# Employee Management System

A simple Employee Management System built with Node.js, Express.js, and MongoDB.

## Features

- ✅ Add new employees
- ✅ Get all employees
- ✅ Get single employee by ID
- ✅ Update employee information
- ✅ Delete employees
- ✅ Project management for employees

## Technologies Used

- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **ES Modules**: Modern JavaScript syntax

## Project Structure

```
tsess/
├── src/
│   ├── DB/
│   │   ├── db.connection.js     # Database connection
│   │   └── models/
│   │       └── employee.model.js
│   └── modules/
│       ├── app.controller.js    # Main app controller
│       └── Employe/
│           ├── empl.controller.js  # Employee routes
│           └── empl.service.js     # Employee business logic
├── index.js                     # Entry point
├── package.json
└── README.md
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/SalahElgarhy/-project-by-mongo.git
cd -project-by-mongo
```

2. Install dependencies:
```bash
npm install
```

3. Make sure MongoDB is running on your local machine (default: `mongodb://127.0.0.1:27017`)

4. Start the application:
```bash
npm start
# or for development
nodemon index.js
```

## API Endpoints

### Employees

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/employee` | Add new employee |
| GET | `/employee` | Get all employees |
| GET | `/employee/:id` | Get employee by ID |
| PATCH | `/employee/:id` | Update employee |
| DELETE | `/employee/:id` | Delete employee |

### Example Requests

**Add Employee:**
```json
POST /employee
{
  "name": "أحمد محمد",
  "email": "ahmed@example.com",
  "position": "Developer",
  "salary": 5000
}
```

**Update Employee:**
```json
PATCH /employee/64f8a123b456789012345678
{
  "name": "أحمد علي",
  "salary": 6000,
  "projects": ["Project A", "Project B"]
}
```

## Database

The application uses MongoDB with a collection named `employees` in the `company` database.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Author

Created by [SalahElgarhy](https://github.com/SalahElgarhy)
