import { GoogleLogout } from "react-google-login";

const clientId = "70680596916-7b01s06rs93h1e8hjndn9crgfjquiqmj.apps.googleusercontent.com"

function Logout(){
return(
<div id="signOutButton">
    <GoogleLogout
    clientId={clientId}
    buttonText={'Logout'}
    onLogoutSuccess={onSuccess}
    />
</div>
);
}

export default Logout;