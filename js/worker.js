import{generate}from'./engine.js';
onmessage=e=>postMessage(generate(e.data));
