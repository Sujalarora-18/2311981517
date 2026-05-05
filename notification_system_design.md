# Notification System Design

## Stage 1: API Design

### 1. Get Notifications

This API is used to fetch all notifications for a user.

**Endpoint:**
GET /notifications

**Headers:**
Authorization: Bearer <token>
Content-Type: application/json

**Response Example:**

```json
{
  "notifications": [
    {
      "id": "uuid",
      "type": "Event | Result | Placement",
      "message": "string",
      "timestamp": "datetime",
      "isRead": false
    }
  ]
}
```

---

### 2. Mark Notification as Read

This API allows marking a specific notification as read.

**Endpoint:**
PATCH /notifications/:id/read

**Response:**

```json
{
  "message": "Notification marked as read"
}
```

---

### 3. Core Features

The system should support the following:

* Fetch all notifications for a user
* Mark notifications as read
* Filter notifications based on type (Event, Result, Placement)
* Pagination to limit the number of results per request

---

### 4. Real-Time Notifications

To support real-time updates, we can use:

* WebSockets (preferred for real-time communication)
* Server-Sent Events (SSE) as an alternative

---

## Stage 2: Database Design

### Database Choice

PostgreSQL is a good fit for this system because:

* It handles structured data efficiently
* It provides strong indexing capabilities
* It ensures data consistency through ACID properties

---

### Table Schema

```sql
CREATE TABLE notifications (
  id UUID PRIMARY KEY,
  student_id INT,
  type VARCHAR(20),
  message TEXT,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP
);
```



### Challenges as Data Grows

* The number of records can grow very large
* Queries may become slower over time
* Increased read latency for users



### Solutions

To handle these issues:

* Use proper indexing
* Implement pagination
* Partition tables based on time (e.g., monthly partitions)
* Archive older data that is rarely accessed



## Stage 3: Query Optimization

### Existing Query (Not Optimized)


SELECT * FROM notifications
WHERE studentID = 1042 AND isRead = false
ORDER BY createdAt ASC;


### Issues

* No index leads to full table scans
* Selecting all columns is unnecessary



### Optimized Index


CREATE INDEX idx_student_read_created 
ON notifications(student_id, is_read, created_at);




### Optimized Query


SELECT id, message, type, created_at
FROM notifications
WHERE student_id = 1042 AND is_read = false
ORDER BY created_at DESC
LIMIT 50;




### Should All Columns Be Indexed?

No, because:

* It increases write overhead
* It consumes more memory
* It slows down insert operations



### Query: Placement Notifications in Last 7 Days


SELECT DISTINCT student_id
FROM notifications
WHERE type = 'Placement'
AND created_at >= NOW() - INTERVAL '7 days';




## Stage 4: Performance Improvements

### Problem

Fetching notifications on every page load can overload the database and increase response time.



### Solutions

1. **Caching (Redis)**
   Store frequently accessed notifications in cache to reduce database hits

2. **Pagination**
   Limit the number of results returned in each request

3. **Lazy Loading**
   Load additional data only when needed (e.g., on scroll)

4. **Background Sync**
   Refresh data periodically instead of querying the database every time



### Trade-offs

| Strategy   | Advantage       | Disadvantage         |
| ---------- | --------------- | -------------------- |
| Cache      | Fast response   | May serve stale data |
| Database   | Always accurate | Slower               |
| Pagination | Efficient       | More API calls       |

---

## Stage 5: Scalability

### Problem with Current Approach


function notify_all(student_ids, message) {
  for (let student_id of student_ids) {
    send_email(student_id, message);
    save_to_db(student_id, message);
    push_to_app(student_id, message);
  }
}


### Issues

* Executes tasks sequentially, making it slow
* A failure in one step can affect the entire process
* No retry mechanism



### Improved Approach (Using Queue)


function notify_all(student_ids, message) {
  for (let id of student_ids) {
    queue.push({ student_id: id, message });
  }
}

// Worker
function processQueue(job) {
  send_email(job.student_id, job.message);
  save_to_db(job.student_id, job.message);
  push_to_app(job.student_id, job.message);
}




### Key Improvements

* Asynchronous processing
* Better fault tolerance
* Retry support
* Improved scalability



### Design Decision

Database operations and external services (like email) should not be tightly coupled.

They should be handled independently using asynchronous workers to ensure better reliability and scalability.


