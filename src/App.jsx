import {
  GithubAuthProvider,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import "./App.css";
import { auth } from "./firebase.init";
import { useState } from "react";

const googleProvider = new GoogleAuthProvider();
const gitHubProvider = new GithubAuthProvider();
gitHubProvider.addScope('user:email')

function App() {
  const [user, setUser] = useState(null);

  const handleGoogleSignIn = () => {
    signInWithPopup(auth, googleProvider)
      .then((result) => {
        console.log(result.user);
        setUser(result.user);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleGithubSignIn = () => {
    signInWithPopup(auth, gitHubProvider)
      .then((result) => {
        console.log(result.user);
        // Condition Diye cheack kore Email dekabo **
        const loggedInUser = result.user
        // Nested Diye if marsi **
        if(!loggedInUser.email){
          if(loggedInUser.providerData){
            const gitProvider = loggedInUser
           .providerData.find(p => p.providerId === 'github.com');
           if(gitProvider && gitProvider.email){
            loggedInUser.email = gitProvider.email;
           }
          }
        }
          
        setUser(result.user);
        
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handelSignOut = () => {
    signOut(auth)
      .then(() => {
        setUser(null);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <>
      <h1>Simpol Dimpol Auth</h1>
      {/* <button onClick={handleGoogleSignIn}>Sign In With Google</button>
      <button onClick={handelSignOut}>Sign Out</button> */}

      {/* Togol korte pari */}
      {user ? (
        <button onClick={handelSignOut}>Sign Out</button>
      ) : (
        <>
          <button onClick={handleGoogleSignIn}>Sign In With Google</button>
          <button onClick={handleGithubSignIn}>Sign In With GitHub</button>
        </>
      )}

      {/* Conditional Rendaring Hisabe Div Korlam */}
      {user && (
        <div>
          <h2>Name: {user.displayName}</h2>
          <h2>Email: {user.email}</h2>
          <img src={user.photoURL} alt="" />
        </div>
      )}
    </>
  );
}

export default App;
