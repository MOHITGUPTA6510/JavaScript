interface ApiResult<T>{
    status : "success" | "error",
    data? : T ,
    errorMessage? : string
};
const userResponse: ApiResult<string[]> = {
    status: "success",
    data: ["Mohit", "Alice", "Bob"]
};

// 2. Error case
const errorResponse: ApiResult<null> = {
    status: "error",
    errorMessage: "404 Page Not Found"
};

function processResult<T> (result : ApiResult<T>):void {
    if(result.status === "success" && result.data){
        console.log("data Loaded" , result.data);
    }else if(result.status === "error"){
        console.log("Fetch failed : " , result.errorMessage);
    }
}

processResult(userResponse);