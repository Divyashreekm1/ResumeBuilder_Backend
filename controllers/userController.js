const admin = require('firebase-admin');
const db = admin.database();

const USERS_REF = 'users';

function pushReturnSnapshot(ref, data){
  return db.ref(ref).push(data).then(snapshot => ({ id: snapshot.key, ...data }));
}

exports.createUser = async (req, res, next) => {
  try {
    const payload = req.body;
    const ref = db.ref(USERS_REF);
    const snapshot = await ref.push(payload);
    res.status(201).json({ success: true, id: snapshot.key, data: payload });
  } catch (err) {
    next(err);
  }
};

exports.listUsers = async (req, res, next) => {
  try {
    const snapshot = await db.ref(USERS_REF).once('value');
    const val = snapshot.val() || {};
    const list = Object.keys(val).map(k => ({ id: k, ...val[k] }));
    res.json({ success: true, data: list });
  } catch (err) {
    next(err);
  }
};

exports.getUser = async (req, res, next) => {
  try {
    const id = req.params.id;
    const snapshot = await db.ref(`${USERS_REF}/${id}`).once('value');
    if (!snapshot.exists()) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, data: snapshot.val() });
  } catch (err) {
    next(err);
  }
};

exports.updateUser = async (req, res, next) => {
  try {
    const id = req.params.id;
    const updates = req.body;
    await db.ref(`${USERS_REF}/${id}`).update(updates);
    res.json({ success: true, message: 'Updated' });
  } catch (err) {
    next(err);
  }
};

exports.deleteUser = async (req, res, next) => {
  try {
    const id = req.params.id;
    await db.ref(`${USERS_REF}/${id}`).remove();
    res.json({ success: true, message: 'Deleted' });
  } catch (err) {
    next(err);
  }
};
