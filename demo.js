import { useState, useEffect, resetHookIndex } from "./reactHookFeature.js";

const [getName, setName] = useState("");
const [count, setcount] = useState(0);

function render() {
  resetHookIndex();
  document.getElementById("nameText").innerText = getName();

  useEffect(() => {
    console.log("🚀 App Component Mounted");
  }, []);

  useEffect(() => {
    console.log("🔄 I run on every render");
  });

  useEffect(() => {
    console.log("📈 name changed to:", getName());
    document.getElementById("box").style.backgroundColor = getName();
  }, [getName()]);


  useEffect(() => {
    console.log("📈 Count changed to:", count());
    document.getElementById("num").innerText = count();
    document.getElementById("btn").innerText = `count ${count()}`
    // return () => {
    //   console.log("🧹 Cleaning up count effect...");
    // };
  }, [count()]);

}
render();

document.getElementById("btn").addEventListener('click', () => {
  setcount(count() + 1, render);
})

document.getElementById("inputbox").addEventListener("input", (e) => {
  setName(e.target.value, render)
})
