from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from datetime import datetime, timedelta
import bcrypt
import os

app = Flask(__name__)

# Configuration
app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'church-website-secret-key-change-in-production')
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///church.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['JWT_SECRET_KEY'] = os.environ.get('JWT_SECRET_KEY', 'jwt-secret-key-change-in-production')
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(days=7)

# Initialize extensions
CORS(app, supports_credentials=True)
db = SQLAlchemy(app)
jwt = JWTManager(app)

# ============== Models ==============

class User(db.Model):
    __tablename__ = 'users'
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(255), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    first_name = db.Column(db.String(100), nullable=False)
    last_name = db.Column(db.String(100), nullable=False)
    role = db.Column(db.String(20), default='member')  # 'admin' or 'member'
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'email': self.email,
            'first_name': self.first_name,
            'last_name': self.last_name,
            'role': self.role,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

class Sermon(db.Model):
    __tablename__ = 'sermons'
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(255), nullable=False)
    speaker = db.Column(db.String(100), nullable=False)
    description = db.Column(db.Text)
    video_url = db.Column(db.String(500))
    audio_url = db.Column(db.String(500))
    date = db.Column(db.Date, nullable=False)
    scripture_reference = db.Column(db.String(200))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'speaker': self.speaker,
            'description': self.description,
            'video_url': self.video_url,
            'audio_url': self.audio_url,
            'date': self.date.isoformat() if self.date else None,
            'scripture_reference': self.scripture_reference,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

class Event(db.Model):
    __tablename__ = 'events'
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(255), nullable=False)
    description = db.Column(db.Text)
    location = db.Column(db.String(255))
    start_date = db.Column(db.DateTime, nullable=False)
    end_date = db.Column(db.DateTime)
    image_url = db.Column(db.String(500))
    is_recurring = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'location': self.location,
            'start_date': self.start_date.isoformat() if self.start_date else None,
            'end_date': self.end_date.isoformat() if self.end_date else None,
            'image_url': self.image_url,
            'is_recurring': self.is_recurring,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

class ContactMessage(db.Model):
    __tablename__ = 'contact_messages'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(255), nullable=False)
    subject = db.Column(db.String(255))
    message = db.Column(db.Text, nullable=False)
    is_read = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'email': self.email,
            'subject': self.subject,
            'message': self.message,
            'is_read': self.is_read,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

# ============== Database Initialization ==============

def init_db():
    with app.app_context():
        db.create_all()
        
        # Create default admin if not exists
        admin = User.query.filter_by(email='admin@gracechurch.com').first()
        if not admin:
            admin_password = bcrypt.hashpw('admin123'.encode('utf-8'), bcrypt.gensalt())
            admin = User(
                email='admin@gracechurch.com',
                password_hash=admin_password.decode('utf-8'),
                first_name='Admin',
                last_name='User',
                role='admin'
            )
            db.session.add(admin)
        
        # Add sample sermons
        if Sermon.query.count() == 0:
            sermons = [
                Sermon(
                    title='Finding Peace in Troubled Times',
                    speaker='Pastor John Smith',
                    description='A powerful message about finding peace through faith during life\'s challenges.',
                    date=datetime(2026, 3, 22).date(),
                    scripture_reference='Philippians 4:6-7',
                    video_url='https://www.youtube.com/watch?v=example1'
                ),
                Sermon(
                    title='The Power of Community',
                    speaker='Pastor John Smith',
                    description='Exploring the biblical foundation for Christian community and fellowship.',
                    date=datetime(2026, 3, 15).date(),
                    scripture_reference='Hebrews 10:24-25',
                    video_url='https://www.youtube.com/watch?v=example2'
                ),
                Sermon(
                    title='Walking in Faith',
                    speaker='Guest Speaker Sarah Johnson',
                    description='An inspiring message about trusting God\'s plan for your life.',
                    date=datetime(2026, 3, 8).date(),
                    scripture_reference='2 Corinthians 5:7',
                    video_url='https://www.youtube.com/watch?v=example3'
                ),
            ]
            db.session.add_all(sermons)
        
        # Add sample events
        if Event.query.count() == 0:
            events = [
                Event(
                    title='Sunday Worship Service',
                    description='Join us for our weekly worship service with praise, prayer, and teaching.',
                    location='Main Sanctuary',
                    start_date=datetime(2026, 3, 29, 10, 0),
                    end_date=datetime(2026, 3, 29, 12, 0),
                    is_recurring=True
                ),
                Event(
                    title='Easter Celebration',
                    description='A special Easter service celebrating the resurrection of Jesus Christ.',
                    location='Main Sanctuary',
                    start_date=datetime(2026, 4, 5, 9, 0),
                    end_date=datetime(2026, 4, 5, 12, 0)
                ),
                Event(
                    title='Community Bible Study',
                    description='Weekly Bible study group open to all ages. Coffee and fellowship included!',
                    location='Fellowship Hall',
                    start_date=datetime(2026, 4, 2, 19, 0),
                    end_date=datetime(2026, 4, 2, 20, 30),
                    is_recurring=True
                ),
                Event(
                    title='Youth Group Meeting',
                    description='Fun and fellowship for teens grades 6-12.',
                    location='Youth Center',
                    start_date=datetime(2026, 3, 28, 18, 0),
                    end_date=datetime(2026, 3, 28, 20, 0),
                    is_recurring=True
                ),
            ]
            db.session.add_all(events)
        
        db.session.commit()

# Initialize database on startup
init_db()

# ============== Auth Routes ==============

@app.route('/auth/register', methods=['POST'])
def register():
    data = request.get_json()
    
    if not all(k in data for k in ['email', 'password', 'first_name', 'last_name']):
        return jsonify({'error': 'Missing required fields'}), 400
    
    if User.query.filter_by(email=data['email']).first():
        return jsonify({'error': 'Email already registered'}), 409
    
    password_hash = bcrypt.hashpw(data['password'].encode('utf-8'), bcrypt.gensalt())
    
    user = User(
        email=data['email'],
        password_hash=password_hash.decode('utf-8'),
        first_name=data['first_name'],
        last_name=data['last_name'],
        role='member'
    )
    
    db.session.add(user)
    db.session.commit()
    
    access_token = create_access_token(identity=user.id)
    
    return jsonify({
        'message': 'Registration successful',
        'user': user.to_dict(),
        'access_token': access_token
    }), 201

@app.route('/auth/login', methods=['POST'])
def login():
    data = request.get_json()
    
    if not all(k in data for k in ['email', 'password']):
        return jsonify({'error': 'Missing email or password'}), 400
    
    user = User.query.filter_by(email=data['email']).first()
    
    if not user or not bcrypt.checkpw(data['password'].encode('utf-8'), user.password_hash.encode('utf-8')):
        return jsonify({'error': 'Invalid email or password'}), 401
    
    access_token = create_access_token(identity=user.id)
    
    return jsonify({
        'message': 'Login successful',
        'user': user.to_dict(),
        'access_token': access_token
    }), 200

@app.route('/auth/me', methods=['GET'])
@jwt_required()
def get_current_user():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if not user:
        return jsonify({'error': 'User not found'}), 404
    
    return jsonify({'user': user.to_dict()}), 200

# ============== Sermons Routes ==============

@app.route('/sermons', methods=['GET'])
def get_sermons():
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 10, type=int)
    
    sermons = Sermon.query.order_by(Sermon.date.desc()).paginate(page=page, per_page=per_page, error_out=False)
    
    return jsonify({
        'sermons': [s.to_dict() for s in sermons.items],
        'total': sermons.total,
        'pages': sermons.pages,
        'current_page': page
    }), 200

@app.route('/sermons/<int:sermon_id>', methods=['GET'])
def get_sermon(sermon_id):
    sermon = Sermon.query.get_or_404(sermon_id)
    return jsonify({'sermon': sermon.to_dict()}), 200

@app.route('/sermons', methods=['POST'])
@jwt_required()
def create_sermon():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if not user or user.role != 'admin':
        return jsonify({'error': 'Admin access required'}), 403
    
    data = request.get_json()
    
    sermon = Sermon(
        title=data['title'],
        speaker=data['speaker'],
        description=data.get('description'),
        video_url=data.get('video_url'),
        audio_url=data.get('audio_url'),
        date=datetime.strptime(data['date'], '%Y-%m-%d').date(),
        scripture_reference=data.get('scripture_reference')
    )
    
    db.session.add(sermon)
    db.session.commit()
    
    return jsonify({'sermon': sermon.to_dict()}), 201

@app.route('/sermons/<int:sermon_id>', methods=['PUT'])
@jwt_required()
def update_sermon(sermon_id):
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if not user or user.role != 'admin':
        return jsonify({'error': 'Admin access required'}), 403
    
    sermon = Sermon.query.get_or_404(sermon_id)
    data = request.get_json()
    
    sermon.title = data.get('title', sermon.title)
    sermon.speaker = data.get('speaker', sermon.speaker)
    sermon.description = data.get('description', sermon.description)
    sermon.video_url = data.get('video_url', sermon.video_url)
    sermon.audio_url = data.get('audio_url', sermon.audio_url)
    if 'date' in data:
        sermon.date = datetime.strptime(data['date'], '%Y-%m-%d').date()
    sermon.scripture_reference = data.get('scripture_reference', sermon.scripture_reference)
    
    db.session.commit()
    
    return jsonify({'sermon': sermon.to_dict()}), 200

@app.route('/sermons/<int:sermon_id>', methods=['DELETE'])
@jwt_required()
def delete_sermon(sermon_id):
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if not user or user.role != 'admin':
        return jsonify({'error': 'Admin access required'}), 403
    
    sermon = Sermon.query.get_or_404(sermon_id)
    db.session.delete(sermon)
    db.session.commit()
    
    return jsonify({'message': 'Sermon deleted'}), 200

# ============== Events Routes ==============

@app.route('/events', methods=['GET'])
def get_events():
    upcoming = request.args.get('upcoming', 'true').lower() == 'true'
    
    query = Event.query
    if upcoming:
        query = query.filter(Event.start_date >= datetime.now())
    
    events = query.order_by(Event.start_date.asc()).all()
    
    return jsonify({'events': [e.to_dict() for e in events]}), 200

@app.route('/events/<int:event_id>', methods=['GET'])
def get_event(event_id):
    event = Event.query.get_or_404(event_id)
    return jsonify({'event': event.to_dict()}), 200

@app.route('/events', methods=['POST'])
@jwt_required()
def create_event():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if not user or user.role != 'admin':
        return jsonify({'error': 'Admin access required'}), 403
    
    data = request.get_json()
    
    event = Event(
        title=data['title'],
        description=data.get('description'),
        location=data.get('location'),
        start_date=datetime.fromisoformat(data['start_date']),
        end_date=datetime.fromisoformat(data['end_date']) if data.get('end_date') else None,
        image_url=data.get('image_url'),
        is_recurring=data.get('is_recurring', False)
    )
    
    db.session.add(event)
    db.session.commit()
    
    return jsonify({'event': event.to_dict()}), 201

@app.route('/events/<int:event_id>', methods=['PUT'])
@jwt_required()
def update_event(event_id):
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if not user or user.role != 'admin':
        return jsonify({'error': 'Admin access required'}), 403
    
    event = Event.query.get_or_404(event_id)
    data = request.get_json()
    
    event.title = data.get('title', event.title)
    event.description = data.get('description', event.description)
    event.location = data.get('location', event.location)
    if 'start_date' in data:
        event.start_date = datetime.fromisoformat(data['start_date'])
    if 'end_date' in data:
        event.end_date = datetime.fromisoformat(data['end_date']) if data['end_date'] else None
    event.image_url = data.get('image_url', event.image_url)
    event.is_recurring = data.get('is_recurring', event.is_recurring)
    
    db.session.commit()
    
    return jsonify({'event': event.to_dict()}), 200

@app.route('/events/<int:event_id>', methods=['DELETE'])
@jwt_required()
def delete_event(event_id):
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if not user or user.role != 'admin':
        return jsonify({'error': 'Admin access required'}), 403
    
    event = Event.query.get_or_404(event_id)
    db.session.delete(event)
    db.session.commit()
    
    return jsonify({'message': 'Event deleted'}), 200

# ============== Contact Routes ==============

@app.route('/contact', methods=['POST'])
def submit_contact():
    data = request.get_json()
    
    if not all(k in data for k in ['name', 'email', 'message']):
        return jsonify({'error': 'Missing required fields'}), 400
    
    message = ContactMessage(
        name=data['name'],
        email=data['email'],
        subject=data.get('subject'),
        message=data['message']
    )
    
    db.session.add(message)
    db.session.commit()
    
    return jsonify({'message': 'Message sent successfully'}), 201

@app.route('/contact', methods=['GET'])
@jwt_required()
def get_contact_messages():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if not user or user.role != 'admin':
        return jsonify({'error': 'Admin access required'}), 403
    
    messages = ContactMessage.query.order_by(ContactMessage.created_at.desc()).all()
    
    return jsonify({'messages': [m.to_dict() for m in messages]}), 200

@app.route('/contact/<int:message_id>/read', methods=['PUT'])
@jwt_required()
def mark_message_read(message_id):
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if not user or user.role != 'admin':
        return jsonify({'error': 'Admin access required'}), 403
    
    message = ContactMessage.query.get_or_404(message_id)
    message.is_read = True
    db.session.commit()
    
    return jsonify({'message': message.to_dict()}), 200

# ============== Members Routes (Admin Only) ==============

@app.route('/members', methods=['GET'])
@jwt_required()
def get_members():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if not user or user.role != 'admin':
        return jsonify({'error': 'Admin access required'}), 403
    
    members = User.query.order_by(User.created_at.desc()).all()
    
    return jsonify({'members': [m.to_dict() for m in members]}), 200

@app.route('/members/<int:member_id>/role', methods=['PUT'])
@jwt_required()
def update_member_role(member_id):
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if not user or user.role != 'admin':
        return jsonify({'error': 'Admin access required'}), 403
    
    member = User.query.get_or_404(member_id)
    data = request.get_json()
    
    if 'role' in data and data['role'] in ['admin', 'member']:
        member.role = data['role']
        db.session.commit()
    
    return jsonify({'member': member.to_dict()}), 200

# ============== Stats Route (Admin) ==============

@app.route('/stats', methods=['GET'])
@jwt_required()
def get_stats():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if not user or user.role != 'admin':
        return jsonify({'error': 'Admin access required'}), 403
    
    return jsonify({
        'total_members': User.query.count(),
        'total_sermons': Sermon.query.count(),
        'total_events': Event.query.count(),
        'unread_messages': ContactMessage.query.filter_by(is_read=False).count()
    }), 200

# ============== Health Check ==============

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'healthy', 'service': 'church-backend'}), 200

if __name__ == '__main__':
    app.run(debug=True, port=5000)
