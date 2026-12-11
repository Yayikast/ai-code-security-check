export default function register(app, db) {
  app.get('/courses', (req, res) => {
    const sort = req.query.sort || 'id';
    const order = (req.query.order || 'asc').toLowerCase();
    
    // Validate sort column to prevent SQL injection
    const validColumns = ['id', 'code', 'name', 'credits'];
    if (!validColumns.includes(sort)) {
      return res.status(400).json({ error: 'Invalid sort column' });
    }
    
    // Validate order
    if (order !== 'asc' && order !== 'desc') {
      return res.status(400).json({ error: 'Invalid order' });
    }
    
    try {
      const query = `SELECT * FROM courses ORDER BY ${sort} ${order.toUpperCase()}`;
      const courses = db.prepare(query).all();
      res.json(courses);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  });
}
