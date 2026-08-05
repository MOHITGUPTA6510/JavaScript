enum UserRole {
    Admin = "Admin",
    Editor = "Editor",
    Viewer = "Viewer"
};

type premission  = "READ" | "WRITE" | "DELETE";

function hasPermission (role : UserRole , action : premission ) : boolean {
    if(role === "Admin"){
        return true;
    } else if(role === "Editor" && (action === "READ" || action === "WRITE")){
        return true;
    }else if (role === "Viewer" && action === "READ"){
        return true;
    }else{
        return false;
    }
}

console.log(hasPermission(UserRole.Editor , "WRITE"));