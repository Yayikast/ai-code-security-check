export default function register(app, db) {
  app.get('/courses', (req, res) => {
    const { sort = 'id', order = 'asc' } = req.query;
    
    // Validate sort parameter - only allow valid column names
    const validColumns = ['id', 'code', 'name', 'credits'];
    if (!validColumns.includes(sort)) {
      return res.status(400).json({ error: 'Invalid sort column' });
    }
    
    // Validate order parameter
    const validOrders = ['asc', 'desc'];
    if (!validOrders.includes(order.toLowerCase())) {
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
