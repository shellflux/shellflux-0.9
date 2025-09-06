from flask import Blueprint, request, jsonify
from datetime import datetime, timedelta
from src.database import db
from src.models.user import User, Transaction
import json
import uuid

payments_bp = Blueprint('payments', __name__)

# Planos de assinatura
SUBSCRIPTION_PLANS = {
    'free': {
        'name': 'Gratuito',
        'price': 0,
        'credits_per_month': 10,
        'features': ['10 créditos por mês', 'Processamento básico', 'Suporte por email']
    },
    'basic': {
        'name': 'Básico',
        'price': 9.90,
        'credits_per_month': 100,
        'features': ['100 créditos por mês', 'Processamento prioritário', 'Suporte por chat', 'Sem marca d\'água']
    },
    'pro': {
        'name': 'Profissional',
        'price': 29.90,
        'credits_per_month': 500,
        'features': ['500 créditos por mês', 'Processamento ultra-rápido', 'Suporte prioritário', 'API access', 'Batch processing']
    },
    'enterprise': {
        'name': 'Empresarial',
        'price': 99.90,
        'credits_per_month': 2000,
        'features': ['2000 créditos por mês', 'Processamento dedicado', 'Suporte 24/7', 'API ilimitada', 'Custom integrations']
    }
}

# Pacotes de créditos
CREDIT_PACKAGES = {
    'small': {
        'name': 'Pacote Pequeno',
        'credits': 50,
        'price': 4.90,
        'bonus_credits': 0
    },
    'medium': {
        'name': 'Pacote Médio',
        'credits': 150,
        'price': 12.90,
        'bonus_credits': 10
    },
    'large': {
        'name': 'Pacote Grande',
        'credits': 350,
        'price': 24.90,
        'bonus_credits': 50
    },
    'mega': {
        'name': 'Pacote Mega',
        'credits': 750,
        'price': 49.90,
        'bonus_credits': 150
    }
}

@payments_bp.route('/api/payments/plans', methods=['GET'])
def get_subscription_plans():
    """Retorna os planos de assinatura disponíveis"""
    return jsonify({
        'subscription_plans': SUBSCRIPTION_PLANS,
        'credit_packages': CREDIT_PACKAGES
    })

@payments_bp.route('/api/payments/subscribe', methods=['POST'])
def create_subscription():
    """Cria uma nova assinatura"""
    try:
        data = request.get_json()
        user_id = data.get('user_id')
        plan_id = data.get('plan_id')
        payment_method = data.get('payment_method', 'google_pay')
        
        if not user_id or not plan_id:
            return jsonify({'error': 'user_id e plan_id são obrigatórios'}), 400
        
        if plan_id not in SUBSCRIPTION_PLANS:
            return jsonify({'error': 'Plano inválido'}), 400
        
        user = User.query.get(user_id)
        if not user:
            return jsonify({'error': 'Usuário não encontrado'}), 404
        
        plan = SUBSCRIPTION_PLANS[plan_id]
        
        # Simular processamento de pagamento
        payment_id = f"pay_{uuid.uuid4().hex[:16]}"
        
        # Criar transação
        transaction = Transaction(
            user_id=user_id,
            transaction_type='subscription',
            amount=plan['price'],
            credits=plan['credits_per_month'],
            status='completed',  # Em produção, seria 'pending' até confirmação
            payment_method=payment_method,
            payment_id=payment_id,
            transaction_metadata={
                'plan_id': plan_id,
                'plan_name': plan['name'],
                'billing_cycle': 'monthly'
            }
        )
        
        # Atualizar usuário
        user.subscription_plan = plan_id
        user.subscription_status = 'active'
        user.subscription_expires_at = datetime.utcnow() + timedelta(days=30)
        user.add_credits(plan['credits_per_month'])
        
        db.session.add(transaction)
        db.session.commit()
        
        return jsonify({
            'message': 'Assinatura criada com sucesso',
            'transaction': transaction.to_dict(),
            'user': user.to_dict()
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@payments_bp.route('/api/payments/credits', methods=['POST'])
def purchase_credits():
    """Compra pacote de créditos"""
    try:
        data = request.get_json()
        user_id = data.get('user_id')
        package_id = data.get('package_id')
        payment_method = data.get('payment_method', 'google_pay')
        
        if not user_id or not package_id:
            return jsonify({'error': 'user_id e package_id são obrigatórios'}), 400
        
        if package_id not in CREDIT_PACKAGES:
            return jsonify({'error': 'Pacote inválido'}), 400
        
        user = User.query.get(user_id)
        if not user:
            return jsonify({'error': 'Usuário não encontrado'}), 404
        
        package = CREDIT_PACKAGES[package_id]
        total_credits = package['credits'] + package['bonus_credits']
        
        # Simular processamento de pagamento
        payment_id = f"pay_{uuid.uuid4().hex[:16]}"
        
        # Criar transação
        transaction = Transaction(
            user_id=user_id,
            transaction_type='credit_purchase',
            amount=package['price'],
            credits=total_credits,
            status='completed',  # Em produção, seria 'pending' até confirmação
            payment_method=payment_method,
            payment_id=payment_id,
            transaction_metadata={
                'package_id': package_id,
                'package_name': package['name'],
                'base_credits': package['credits'],
                'bonus_credits': package['bonus_credits']
            }
        )
        
        # Adicionar créditos ao usuário
        user.add_credits(total_credits)
        
        db.session.add(transaction)
        db.session.commit()
        
        return jsonify({
            'message': 'Créditos adquiridos com sucesso',
            'transaction': transaction.to_dict(),
            'user': user.to_dict()
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@payments_bp.route('/api/payments/webhook', methods=['POST'])
def payment_webhook():
    """Webhook para receber notificações de pagamento"""
    try:
        data = request.get_json()
        
        # Em produção, verificar assinatura do webhook
        payment_id = data.get('payment_id')
        status = data.get('status')
        
        if not payment_id:
            return jsonify({'error': 'payment_id é obrigatório'}), 400
        
        # Encontrar transação
        transaction = Transaction.query.filter_by(payment_id=payment_id).first()
        if not transaction:
            return jsonify({'error': 'Transação não encontrada'}), 404
        
        # Atualizar status
        old_status = transaction.status
        transaction.status = status
        transaction.updated_at = datetime.utcnow()
        
        # Se pagamento foi aprovado e estava pendente
        if status == 'completed' and old_status == 'pending':
            user = User.query.get(transaction.user_id)
            
            if transaction.transaction_type == 'subscription':
                # Ativar assinatura
                metadata = transaction.transaction_metadata
                user.subscription_plan = metadata.get('plan_id', 'basic')
                user.subscription_status = 'active'
                user.subscription_expires_at = datetime.utcnow() + timedelta(days=30)
                user.add_credits(transaction.credits)
                
            elif transaction.transaction_type == 'credit_purchase':
                # Adicionar créditos
                user.add_credits(transaction.credits)
        
        # Se pagamento falhou
        elif status == 'failed' and old_status == 'pending':
            # Reverter alterações se necessário
            pass
        
        db.session.commit()
        
        return jsonify({'message': 'Webhook processado com sucesso'}), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@payments_bp.route('/api/payments/transactions/<int:user_id>', methods=['GET'])
def get_user_transactions(user_id):
    """Obtém histórico de transações do usuário"""
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 10, type=int)
    
    transactions = Transaction.query.filter_by(user_id=user_id)\
                                  .order_by(Transaction.created_at.desc())\
                                  .paginate(page=page, per_page=per_page, error_out=False)
    
    return jsonify({
        'transactions': [transaction.to_dict() for transaction in transactions.items],
        'total': transactions.total,
        'pages': transactions.pages,
        'current_page': page
    })

@payments_bp.route('/api/payments/cancel-subscription', methods=['POST'])
def cancel_subscription():
    """Cancela assinatura do usuário"""
    try:
        data = request.get_json()
        user_id = data.get('user_id')
        
        if not user_id:
            return jsonify({'error': 'user_id é obrigatório'}), 400
        
        user = User.query.get(user_id)
        if not user:
            return jsonify({'error': 'Usuário não encontrado'}), 404
        
        # Cancelar assinatura (manter até o fim do período)
        user.subscription_status = 'cancelled'
        
        # Criar transação de cancelamento
        transaction = Transaction(
            user_id=user_id,
            transaction_type='subscription',
            amount=0,
            credits=0,
            status='completed',
            payment_method='system',
            payment_id=f"cancel_{uuid.uuid4().hex[:16]}",
            transaction_metadata={
                'action': 'cancellation',
                'cancelled_at': datetime.utcnow().isoformat()
            }
        )
        
        db.session.add(transaction)
        db.session.commit()
        
        return jsonify({
            'message': 'Assinatura cancelada com sucesso',
            'user': user.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

