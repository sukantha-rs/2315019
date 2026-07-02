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