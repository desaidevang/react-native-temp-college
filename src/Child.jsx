import Grandchild from "./Grandchild";
function Child({username}) {
  return (
    <div>
      <h2>I am child i do not need username, I just forward it</h2>
      <Grandchild username={username} />
    </div>
  );
}
export default Child;