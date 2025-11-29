db = db.getSiblingDB('admin');
db.createUser({
  user: 'admin',
  pwd: '#KndKeKm1995@',  // admin password
  roles: [{ role: 'root', db: 'admin' }]
});

// Create application users and databases
db.getSiblingDB('mitaniq').createUser({
  user: 'mitaniq',
  pwd: '#eCxmClkmaqhea1h1104',
  roles: [{ role: 'readWrite', db: 'mitaniq' }]
});

db.getSiblingDB('kanban').createUser({
  user: 'mitaniq',
  pwd: '#eCxmClkmaqhea1h1104',
  roles: [{ role: 'readWrite', db: 'kanban' }]
});

print('MongoDB initialization completed');

