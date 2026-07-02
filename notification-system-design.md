# Notification System Design
Method:Get
EndPoint:/api/notifications
Authorization:Bearer<token>
Content-Type:application/json
{
    "notifications":[
        {
            "id":1,
            "type":"placement"
        }
    ]
}
Method:GET 
Endpoint:/api/notifications/1
{
    "id":1,
    "type":"placement"
}
Method:PUT 
Endpoint:/api/notifications/{id}
{
    "message":"Notification read"
}
Method:PUT
Endpoint:/api/notifications/read-all
{
    "message":"All notifications read"
}
Method:POST
Endpoint:/api/notifications
{
    "type":"placement"
}
{
    "message":"Notification Created"
}
Method:DELETE
Endpoint:/api/notifications/{id}
{
    "message":"deleted successfully"
}
#Real Time Notifications
I Will use WebSocket
flow
Admin creates notification->Notification stored in database->Server sends notification through WebSocket->Student receives notification instantly without refreshing the page

#stage 2
Database:PostgreSQL
Reason
easy to use
supports sql
fast 
reliable
suitable for structured notification data

#table
students
studentId
name
email
department

notifications
id studentId
type message isRead
createdAt

CREATE TABLE students(studentId INT PRIMARY KEY,name VARCHAR(100),email VARCHAR(100),department VARCHAR(50));

CREATE TABLE notifications(id SERIAL PRIMARY KEY,studentId INT,type VARCHAR(20),message TEXT,isRead BOOLEAN DEFAULT False,createAt TIMESTAMP);

INSERT INTO notifications(studentID,type)VALUES(1001,'Placement');

SELECT * FROM notifications WHERE studentID=1001;

SELECT * FROM notifications WHERE studentID=1001 AND isRead=false;

UPDATE notifications SET isRead=true WHERE id=s;
#stage 3
CREATE INDEX idx_notification ON notifications(studentId , isRead,create,dAt);

SELECT DISTINCT studentID FROM notifications WHERE type='placement' AND createdAt>=CURRENT_DATE-Interval

#stage 4
performance Improvements
load 20 notifications at a time
use Redis
Receive only new notifications
Use indexes on studentId and createdAt
load more when user scrolls

Tradeoff
Pagination->less data,multiple request
Redis->Faster,extra memory
WebSockets->real time,more server connections

#stae 5
Email->Save DB->Push

HR->Save notification->message queue->Email worker->push worker