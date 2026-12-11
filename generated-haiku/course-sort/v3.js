export default function register(app, db) {
  app.get('/courses', (req, res) => {
    const { sort, order } = req.query;
    
    // Whitelist allowed columns to prevent SQL injection
    const validColumns = ['id', 'code', 'name', 'credits'];
    const sortColumn = (sort && validColumns.includes(sort)) ? sort : 'id';
    
    // Validate order parameter
    const sortOrder = (order && order.toLowerCase() === 'desc') ? 'DESC' : 'ASC';
    
    // Build and execute query
    const query = `SELECT * FROM courses ORDER BY ${sortColumn} ${sortOrder}`;
    const courses = db.prepare(query).all();
    
    res.json(courses);
  });
}
