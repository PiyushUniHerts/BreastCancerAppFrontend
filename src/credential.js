import React from "react";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import jwt_decode from "jwt-decode";

function Credential() {
  return (
    <GoogleOAuthProvider clientId="70680596916-7b01s06rs93h1e8hjndn9crgfjquiqmj.apps.googleusercontent.com">
      <GoogleLogin
        onSuccess={(credentialResponse) => {
          const userData = jwt_decode(credentialResponse.credential);
          console.log(userData);
        }}
        onError={() => {
          console.log("Login Failed");
        }}
      />
    </GoogleOAuthProvider>
  );
}

export default Credential;
