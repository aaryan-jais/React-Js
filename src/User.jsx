// function User() {
//   return (
//     <div>
//       <h1>User Component</h1>
//     </div>
//   );
// }

// export default User;

// function User({user}) {
//     // console.log(name)
//   return (
//     <div>
//         <hr />
//        <h1>Name: {user.name}</h1>
//        <h1>Age: {user.age}</h1>
//          <h1>Email: {user.email}</h1>
//     </div>
//   );
// }
// function User({ name = "New User" }) {
//   return <h1>Hi, {name}</h1>;
// }
const User = ({ user }) => {
  return (
    <div style={{
    border: "1px solid green",
    padding: "10px",
    margin: "10px",
    width: "400px",
    borderRadius: "5px",
  }}>
      <h3>
        Name: <span style={{ color: "green" }}>{user.name}</span>
      </h3>
      <h3>
        Age: <span style={{ color: "green" }}>{user.age}</span>
      </h3>
      <h3>
        Email: <span style={{ color: "green" }}>{user.email}</span>
      </h3>
    </div>
  );
};



export default User;

