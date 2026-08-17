const employees = [
  {
    "id": 1,
    "email": "employee1@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Prepare monthly report",
        "description": "Compile expense data for July",
        "date": "2026-07-31",
        "category": "Reporting",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Client follow-up",
        "description": "Email pending clients about invoices",
        "date": "2026-08-02",
        "category": "Communication",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "System backup",
        "description": "Run weekly backup of database",
        "date": "2026-08-03",
        "category": "Maintenance",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      }
    ]
  },
  {
    "id": 2,
    "email": "employee2@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Design homepage banner",
        "description": "Create new banner for August campaign",
        "date": "2026-08-01",
        "category": "Design",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Bug fix #234",
        "description": "Resolve login issue reported by QA",
        "date": "2026-08-02",
        "category": "Development",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Team meeting",
        "description": "Weekly sync with project team",
        "date": "2026-08-04",
        "category": "Meetings",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Update documentation",
        "description": "Add API changes to docs",
        "date": "2026-08-05",
        "category": "Documentation",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      }
    ]
  },
  {
    "id": 3,
    "email": "employee3@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Inventory check",
        "description": "Verify stock levels in warehouse",
        "date": "2026-08-01",
        "category": "Operations",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Vendor call",
        "description": "Discuss new supply contract",
        "date": "2026-08-02",
        "category": "Communication",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Training session",
        "description": "Conduct onboarding for new hires",
        "date": "2026-08-03",
        "category": "HR",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      }
    ]
  },
  {
    "id": 4,
    "email": "employee4@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Server monitoring",
        "description": "Check logs for downtime alerts",
        "date": "2026-08-01",
        "category": "IT",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Patch update",
        "description": "Apply latest security patches",
        "date": "2026-08-02",
        "category": "IT",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Incident report",
        "description": "Document outage from last week",
        "date": "2026-08-03",
        "category": "Reporting",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Firewall audit",
        "description": "Review firewall rules",
        "date": "2026-08-04",
        "category": "Security",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      }
    ]
  },
  {
    "id": 5,
    "email": "employee5@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Marketing plan",
        "description": "Draft Q3 marketing strategy",
        "date": "2026-08-01",
        "category": "Marketing",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Social media posts",
        "description": "Schedule posts for August",
        "date": "2026-08-02",
        "category": "Marketing",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Campaign analysis",
        "description": "Review July campaign performance",
        "date": "2026-08-03",
        "category": "Analytics",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      }
    ]
  }
]

const admin = [
  {
    "id": "A1",
    "email": "admin@example.com",
    "password": "123"
  }
]

export const setLocalStorage = () => {
  localStorage.setItem('employees', JSON.stringify(employees))
  localStorage.setItem('admin', JSON.stringify(admin))
}

export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem('employees'))
  const admin = JSON.parse(localStorage.getItem('admin'))
  
  return{employees,admin}
 
}