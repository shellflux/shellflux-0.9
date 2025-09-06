from flask import Blueprint, request, jsonify, current_app
from werkzeug.utils import secure_filename
import os
import uuid
from datetime import datetime
from src.database import db
from src.models.user import User, Task
import json

tasks_bp = Blueprint('tasks', __name__)

# Configurações de upload
UPLOAD_FOLDER = 'uploads'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'bmp', 'tiff', 'webp'}

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def ensure_upload_dir():
    """Garante que o diretório de upload existe"""
    upload_path = os.path.join(current_app.root_path, 'static', UPLOAD_FOLDER)
    os.makedirs(upload_path, exist_ok=True)
    return upload_path

@tasks_bp.route('/api/tasks', methods=['POST'])
def create_task():
    """Cria uma nova tarefa de processamento de imagem"""
    try:
        # Verificar se há arquivo no request
        if 'file' not in request.files:
            return jsonify({'error': 'Nenhum arquivo enviado'}), 400
        
        file = request.files['file']
        if file.filename == '':
            return jsonify({'error': 'Nenhum arquivo selecionado'}), 400
        
        if not allowed_file(file.filename):
            return jsonify({'error': 'Tipo de arquivo não permitido'}), 400
        
        # Obter dados do formulário
        user_id = request.form.get('user_id', 1)  # Por enquanto, usuário padrão
        task_type = request.form.get('task_type', 'remove_background')
        settings = request.form.get('settings', '{}')
        
        try:
            settings = json.loads(settings)
        except json.JSONDecodeError:
            settings = {}
        
        # Verificar usuário e créditos
        user = User.query.get(user_id)
        if not user:
            return jsonify({'error': 'Usuário não encontrado'}), 404
        
        # Definir custo baseado no tipo de tarefa
        credits_cost = {
            'remove_background': 1,
            'upscale': 2,
            'enhance': 1,
            'colorize': 2,
            'style_transfer': 3
        }.get(task_type, 1)
        
        if not user.consume_credits(credits_cost):
            return jsonify({'error': 'Créditos insuficientes'}), 402
        
        # Salvar arquivo
        ensure_upload_dir()
        filename = secure_filename(file.filename)
        unique_filename = f"{uuid.uuid4()}_{filename}"
        upload_path = os.path.join(current_app.root_path, 'static', UPLOAD_FOLDER)
        file_path = os.path.join(upload_path, unique_filename)
        file.save(file_path)
        
        # Criar tarefa no banco
        task = Task(
            user_id=user_id,
            task_type=task_type,
            status='pending',
            input_file_path=f"{UPLOAD_FOLDER}/{unique_filename}",
            settings=settings,
            credits_cost=credits_cost
        )
        
        db.session.add(task)
        db.session.commit()
        
        # Simular processamento (em produção, isso seria uma fila de tarefas)
        process_task_simulation(task)
        
        return jsonify({
            'message': 'Tarefa criada com sucesso',
            'task': task.to_dict(),
            'user_credits': user.credits
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@tasks_bp.route('/api/tasks/<int:task_id>', methods=['GET'])
def get_task(task_id):
    """Obtém informações de uma tarefa específica"""
    task = Task.query.get_or_404(task_id)
    return jsonify(task.to_dict())

@tasks_bp.route('/api/tasks/user/<int:user_id>', methods=['GET'])
def get_user_tasks(user_id):
    """Obtém todas as tarefas de um usuário"""
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 10, type=int)
    
    tasks = Task.query.filter_by(user_id=user_id)\
                     .order_by(Task.created_at.desc())\
                     .paginate(page=page, per_page=per_page, error_out=False)
    
    return jsonify({
        'tasks': [task.to_dict() for task in tasks.items],
        'total': tasks.total,
        'pages': tasks.pages,
        'current_page': page
    })

@tasks_bp.route('/api/tasks/<int:task_id>/status', methods=['GET'])
def get_task_status(task_id):
    """Obtém apenas o status de uma tarefa"""
    task = Task.query.get_or_404(task_id)
    return jsonify({
        'id': task.id,
        'status': task.status,
        'progress': get_task_progress(task)
    })

def get_task_progress(task):
    """Simula progresso da tarefa baseado no tempo"""
    if task.status == 'completed':
        return 100
    elif task.status == 'failed':
        return 0
    elif task.status == 'processing':
        # Simular progresso baseado no tempo decorrido
        if task.started_at:
            elapsed = (datetime.utcnow() - task.started_at).total_seconds()
            progress = min(int(elapsed * 10), 95)  # Máximo 95% até completar
            return progress
    return 0

def process_task_simulation(task):
    """Simula o processamento de uma tarefa"""
    import threading
    import time
    
    def simulate_processing():
        try:
            # Marcar como processando
            task.status = 'processing'
            task.started_at = datetime.utcnow()
            db.session.commit()
            
            # Simular tempo de processamento (2-5 segundos)
            processing_time = 3
            time.sleep(processing_time)
            
            # Simular resultado (copiar arquivo de entrada como saída)
            input_path = os.path.join(current_app.root_path, 'static', task.input_file_path)
            output_filename = f"processed_{os.path.basename(task.input_file_path)}"
            output_path = os.path.join(current_app.root_path, 'static', UPLOAD_FOLDER, output_filename)
            
            # Em produção, aqui seria o processamento real da imagem
            import shutil
            shutil.copy2(input_path, output_path)
            
            # Marcar como concluído
            task.status = 'completed'
            task.output_file_path = f"{UPLOAD_FOLDER}/{output_filename}"
            task.completed_at = datetime.utcnow()
            db.session.commit()
            
        except Exception as e:
            task.status = 'failed'
            task.error_message = str(e)
            task.completed_at = datetime.utcnow()
            db.session.commit()
    
    # Executar em thread separada
    thread = threading.Thread(target=simulate_processing)
    thread.daemon = True
    thread.start()

@tasks_bp.route('/api/tasks/types', methods=['GET'])
def get_task_types():
    """Retorna os tipos de tarefas disponíveis e seus custos"""
    return jsonify({
        'task_types': [
            {
                'id': 'remove_background',
                'name': 'Remover Fundo',
                'description': 'Remove o fundo da imagem automaticamente',
                'credits_cost': 1,
                'processing_time': '2-5 segundos'
            },
            {
                'id': 'upscale',
                'name': 'Aumentar Resolução',
                'description': 'Aumenta a resolução da imagem usando IA',
                'credits_cost': 2,
                'processing_time': '5-10 segundos'
            },
            {
                'id': 'enhance',
                'name': 'Melhorar Qualidade',
                'description': 'Melhora a qualidade e nitidez da imagem',
                'credits_cost': 1,
                'processing_time': '3-7 segundos'
            },
            {
                'id': 'colorize',
                'name': 'Colorizar',
                'description': 'Adiciona cores a imagens em preto e branco',
                'credits_cost': 2,
                'processing_time': '5-8 segundos'
            },
            {
                'id': 'style_transfer',
                'name': 'Transferência de Estilo',
                'description': 'Aplica o estilo de uma imagem a outra',
                'credits_cost': 3,
                'processing_time': '8-15 segundos'
            }
        ]
    })

