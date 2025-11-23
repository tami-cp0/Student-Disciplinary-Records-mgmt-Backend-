# Student Disciplinary Records Management API

This API provides endpoints for managing student disciplinary records, including students, staff, departments, cases, penalties, panels, panel members, and case evidence.

## Base URL

```
http://localhost:3004/api
```

## Authentication

Currently, no authentication is implemented. All endpoints are open.

## Error Responses

-   `400 Bad Request`: Invalid input data.
-   `404 Not Found`: Resource not found.
-   `500 Internal Server Error`: Server error.

## Endpoints

### Students

#### Get All Students

-   **GET** `/students`
-   **Response**: Array of student objects.

#### Get Student by ID

-   **GET** `/students/:id`
-   **Parameters**: `id` (integer)
-   **Response**: Student object.

#### Create Student

-   **POST** `/students`
-   **Body**:
    ```json
    {
    	"first_name": "string",
    	"last_name": "string",
    	"matric_no": "string (7 characters)",
    	"email": "string",
    	"department_id": "integer"
    }
    ```
-   **Response**: `{ "id": integer, "message": "Student created" }`

#### Update Student

-   **PUT** `/students/:id`
-   **Parameters**: `id` (integer)
-   **Body**: Partial student object.
-   **Response**: `{ "message": "Student updated" }`

#### Delete Student

-   **DELETE** `/students/:id`
-   **Parameters**: `id` (integer)
-   **Response**: `{ "message": "Student deleted" }`

### Staff

#### Get All Staff

-   **GET** `/staff`
-   **Response**: Array of staff objects.

#### Get Staff by ID

-   **GET** `/staff/:id`
-   **Parameters**: `id` (integer)
-   **Response**: Staff object.

#### Create Staff

-   **POST** `/staff`
-   **Body**:
    ```json
    {
    	"name": "string",
    	"email": "string"
    }
    ```
-   **Response**: `{ "id": integer, "message": "Staff created" }`

#### Update Staff

-   **PUT** `/staff/:id`
-   **Parameters**: `id` (integer)
-   **Body**: Partial staff object.
-   **Response**: `{ "message": "Staff updated" }`

#### Delete Staff

-   **DELETE** `/staff/:id`
-   **Parameters**: `id` (integer)
-   **Response**: `{ "message": "Staff deleted" }`

### Departments

#### Get All Departments

-   **GET** `/departments`
-   **Response**: Array of department objects.

#### Get Department by ID

-   **GET** `/departments/:id`
-   **Parameters**: `id` (integer)
-   **Response**: Department object.

#### Create Department

-   **POST** `/departments`
-   **Body**:
    ```json
    {
    	"name": "string"
    }
    ```
-   **Response**: `{ "id": integer, "message": "Department created" }`

#### Update Department

-   **PUT** `/departments/:id`
-   **Parameters**: `id` (integer)
-   **Body**: Partial department object.
-   **Response**: `{ "message": "Department updated" }`

#### Delete Department

-   **DELETE** `/departments/:id`
-   **Parameters**: `id` (integer)
-   **Response**: `{ "message": "Department deleted" }`

### Cases

#### Get All Cases

-   **GET** `/cases`
-   **Response**: Array of case objects.

#### Get Case by ID

-   **GET** `/cases/:id`
-   **Parameters**: `id` (integer)
-   **Response**: Case object.

#### Create Case

-   **POST** `/cases`
-   **Body**:
    ```json
    {
    	"student_id": "integer",
    	"reported_by_staff_id": "integer",
    	"title": "string",
    	"description": "string",
    	"incident_date": "string (date)"
    }
    ```
-   **Response**: `{ "id": integer, "message": "Case created" }`

#### Update Case

-   **PUT** `/cases/:id`
-   **Parameters**: `id` (integer)
-   **Body**: Partial case object.
-   **Response**: `{ "message": "Case updated" }`

#### Delete Case

-   **DELETE** `/cases/:id`
-   **Parameters**: `id` (integer)
-   **Response**: `{ "message": "Case deleted" }`

### Penalties

#### Get All Penalties

-   **GET** `/penalties`
-   **Response**: Array of penalty objects.

#### Get Penalty by ID

-   **GET** `/penalties/:id`
-   **Parameters**: `id` (integer)
-   **Response**: Penalty object.

#### Create Penalty

-   **POST** `/penalties`
-   **Body**:
    ```json
    {
    	"case_id": "integer",
    	"type": "string",
    	"duration": "string"
    }
    ```
-   **Response**: `{ "id": integer, "message": "Penalty created" }`

#### Update Penalty

-   **PUT** `/penalties/:id`
-   **Parameters**: `id` (integer)
-   **Body**: Partial penalty object.
-   **Response**: `{ "message": "Penalty updated" }`

#### Delete Penalty

-   **DELETE** `/penalties/:id`
-   **Parameters**: `id` (integer)
-   **Response**: `{ "message": "Penalty deleted" }`

### Panels

#### Get All Panels

-   **GET** `/panels`
-   **Response**: Array of panel objects.

#### Get Panel by ID

-   **GET** `/panels/:id`
-   **Parameters**: `id` (integer)
-   **Response**: Panel object.

#### Create Panel

-   **POST** `/panels`
-   **Body**:
    ```json
    {
    	"case_id": "integer"
    }
    ```
-   **Response**: `{ "id": integer, "message": "Panel created" }`

#### Update Panel

-   **PUT** `/panels/:id`
-   **Parameters**: `id` (integer)
-   **Body**: Partial panel object.
-   **Response**: `{ "message": "Panel updated" }`

#### Delete Panel

-   **DELETE** `/panels/:id`
-   **Parameters**: `id` (integer)
-   **Response**: `{ "message": "Panel deleted" }`

### Panel Members

#### Get All Panel Members

-   **GET** `/panel-members`
-   **Response**: Array of panel member objects.

#### Get Panel Member by ID

-   **GET** `/panel-members/:id`
-   **Parameters**: `id` (integer)
-   **Response**: Panel member object.

#### Create Panel Member

-   **POST** `/panel-members`
-   **Body**:
    ```json
    {
    	"panel_id": "integer",
    	"staff_id": "integer"
    }
    ```
-   **Response**: `{ "id": integer, "message": "Panel member created" }`

#### Update Panel Member

-   **PUT** `/panel-members/:id`
-   **Parameters**: `id` (integer)
-   **Body**: Partial panel member object.
-   **Response**: `{ "message": "Panel member updated" }`

#### Delete Panel Member

-   **DELETE** `/panel-members/:id`
-   **Parameters**: `id` (integer)
-   **Response**: `{ "message": "Panel member deleted" }`

### Case Evidence

#### Get All Case Evidence

-   **GET** `/case-evidence`
-   **Response**: Array of case evidence objects.

#### Get Case Evidence by ID

-   **GET** `/case-evidence/:id`
-   **Parameters**: `id` (integer)
-   **Response**: Case evidence object.

#### Create Case Evidence

-   **POST** `/case-evidence`
-   **Body**:
    ```json
    {
    	"case_id": "integer",
    	"file_type": "string",
    	"file_data": "string (binary data)",
    	"description": "string (optional)"
    }
    ```
-   **Response**: `{ "id": integer, "message": "Case evidence created" }`

#### Update Case Evidence

-   **PUT** `/case-evidence/:id`
-   **Parameters**: `id` (integer)
-   **Body**: Partial case evidence object.
-   **Response**: `{ "message": "Case evidence updated" }`

#### Delete Case Evidence

-   **DELETE** `/case-evidence/:id`
-   **Parameters**: `id` (integer)
-   **Response**: `{ "message": "Case evidence deleted" }`

## Data Models

### Student

```json
{
	"id": "integer",
	"first_name": "string",
	"last_name": "string",
	"matric_no": "string",
	"email": "string",
	"department_id": "integer"
}
```

### Staff

```json
{
	"id": "integer",
	"name": "string",
	"email": "string"
}
```

### Department

```json
{
	"id": "integer",
	"name": "string"
}
```

### Case

```json
{
	"id": "integer",
	"student_id": "integer",
	"reported_by_staff_id": "integer",
	"title": "string",
	"description": "string",
	"incident_date": "string",
	"created_at": "string",
	"updated_at": "string"
}
```

### Penalty

```json
{
	"id": "integer",
	"case_id": "integer",
	"type": "string",
	"duration": "string",
	"created_at": "string",
	"updated_at": "string"
}
```

### Panel

```json
{
	"id": "integer",
	"case_id": "integer",
	"created_at": "string",
	"updated_at": "string"
}
```

### Panel Member

```json
{
	"id": "integer",
	"panel_id": "integer",
	"staff_id": "integer",
	"created_at": "string",
	"updated_at": "string"
}
```

### Case Evidence

```json
{
	"id": "integer",
	"case_id": "integer",
	"file_type": "string",
	"file_data": "string",
	"description": "string",
	"uploaded_at": "string"
}
```
