import axious from "axious";
const TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMzE1MDE5QG5lYy5lZHUuaW4iLCJleHAiOjE3ODI5Njk0NTksImlhdCI6MTc4Mjk2ODU1OSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImViM2Q4Zjc3LTA2OGItNGJmMC1hOWUyLWM4YTUwZjMyMGNlMCIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InN1a2FudGhhIHIgcyIsInN1YiI6IjRlZWExN2YzLTY3MWMtNDE2MC1iNTYwLTdjYjgzZDc0ZDI0YSJ9LCJlbWFpbCI6IjIzMTUwMTlAbmVjLmVkdS5pbiIsIm5hbWUiOiJzdWthbnRoYSByIHMiLCJyb2xsTm8iOiIyMzE1MDE5IiwiYWNjZXNzQ29kZSI6IkVSelV5eCIsImNsaWVudElEIjoiNGVlYTE3ZjMtNjcxYy00MTYwLWI1NjAtN2NiODNkNzRkMjRhIiwiY2xpZW50U2VjcmV0IjoibmdZelFLcHN6amZiWlZwcCJ9.yFYuA1gSXWPb711rJce9k8KPYxhwxtJsuzedgBJBtvk";
export async function log(stack,level,packageName,message){
    try{
        await axious.post("http://4.224.186.213/evaluation-service/logs",
            {
                stack,
                level,
                package:packageName,
                message,
            },
            {
                headers:{
                    Authorization:'Bearer ${TOKEN}',
                },
            }
        );
    }catch(err){
        console.log("Log Failed");
    }
}
