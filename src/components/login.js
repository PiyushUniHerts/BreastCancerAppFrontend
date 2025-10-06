import GoogleLogin from "react-google-login";

const clientID = " 70680596916-7b01s06rs93h1e8hjndn9crgfjquiqmj.apps.googleusercontent.com";

function Login(){
    return (
        <div id = "signInButton">
            <   GoogleLogin clientId = {clientID} buttonText = "Login" 
            onSuccess={onSuccess}
             onFailure={onFailure}
             cookiePolicy={'single_host'}
             isSignedIn={true}
                />
        </div>
    )
}

export default Login;