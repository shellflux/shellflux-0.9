from datetime import datetime
from src.database import db

class User(db.Model):
    __tablename__ = 'users'
    
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    name = db.Column(db.String(100), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Plano de assinatura
    subscription_plan = db.Column(db.String(20), default='free')  # free, basic, pro, enterprise
    subscription_status = db.Column(db.String(20), default='active')  # active, cancelled, expired
    subscription_expires_at = db.Column(db.DateTime)
    
    # Sistema de créditos
    credits = db.Column(db.Integer, default=10)  # Créditos disponíveis
    total_credits_used = db.Column(db.Integer, default=0)
    
    # Relacionamentos
    tasks = db.relationship('Task', backref='user', lazy=True, cascade='all, delete-orphan')
    transactions = db.relationship('Transaction', backref='user', lazy=True)
    
    def to_dict(self):
        return {
            'id': self.id,
            'email': self.email,
            'name': self.name,
            'subscription_plan': self.subscription_plan,
            'subscription_status': self.subscription_status,
            'subscription_expires_at': self.subscription_expires_at.isoformat() if self.subscription_expires_at else None,
            'credits': self.credits,
            'total_credits_used': self.total_credits_used,
            'created_at': self.created_at.isoformat(),
            'updated_at': self.updated_at.isoformat()
        }
    
    def consume_credits(self, amount):
        """Consome créditos do usuário"""
        if self.credits >= amount:
            self.credits -= amount
            self.total_credits_used += amount
            return True
        return False
    
    def add_credits(self, amount):
        """Adiciona créditos ao usuário"""
        self.credits += amount
        db.session.commit()

class Task(db.Model):
    __tablename__ = 'tasks'
    
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    
    # Informações da tarefa
    task_type = db.Column(db.String(50), nullable=False)  # remove_background, upscale, etc.
    status = db.Column(db.String(20), default='pending')  # pending, processing, completed, failed
    
    # Arquivos
    input_file_path = db.Column(db.String(255))
    output_file_path = db.Column(db.String(255))
    
    # Configurações específicas da tarefa
    settings = db.Column(db.JSON)  # Configurações específicas em JSON
    
    # Custos
    credits_cost = db.Column(db.Integer, default=1)
    
    # Timestamps
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    started_at = db.Column(db.DateTime)
    completed_at = db.Column(db.DateTime)
    
    # Mensagens de erro
    error_message = db.Column(db.Text)
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'task_type': self.task_type,
            'status': self.status,
            'input_file_path': self.input_file_path,
            'output_file_path': self.output_file_path,
            'settings': self.settings,
            'credits_cost': self.credits_cost,
            'created_at': self.created_at.isoformat(),
            'started_at': self.started_at.isoformat() if self.started_at else None,
            'completed_at': self.completed_at.isoformat() if self.completed_at else None,
            'error_message': self.error_message
        }

class Transaction(db.Model):
    __tablename__ = 'transactions'
    
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    
    # Informações da transação
    transaction_type = db.Column(db.String(20), nullable=False)  # credit_purchase, subscription, credit_usage
    amount = db.Column(db.Float)  # Valor monetário
    credits = db.Column(db.Integer)  # Quantidade de créditos
    
    # Status da transação
    status = db.Column(db.String(20), default='pending')  # pending, completed, failed, refunded
    
    # Informações de pagamento
    payment_method = db.Column(db.String(50))  # google_pay, stripe, etc.
    payment_id = db.Column(db.String(100))  # ID da transação no gateway
    
    # Metadados
    transaction_metadata = db.Column(db.JSON)
    
    # Timestamps
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'transaction_type': self.transaction_type,
            'amount': self.amount,
            'credits': self.credits,
            'status': self.status,
            'payment_method': self.payment_method,
            'payment_id': self.payment_id,
            'transaction_metadata': self.transaction_metadata,
            'created_at': self.created_at.isoformat(),
            'updated_at': self.updated_at.isoformat()
        }
