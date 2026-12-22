import {initializeApp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {getFirestore, doc, getDoc} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore-lite.js';

const key='movies.hidden.v1';
const storage={
  async read(){return JSON.parse(localStorage.getItem(key)||'[]')},
  async hide(title){
    const titles=new Set(await this.read());
    titles.add(title);
    localStorage.setItem(key,JSON.stringify([...titles]));
  }
};

const status=document.querySelector('#empty');
status.textContent='Loading titles…';
try{
  const config=await (await fetch('/firebase-config.json')).json();
  const db=getFirestore(initializeApp(config));
  const snapshot=await getDoc(doc(db,'public','library'));
  if(!snapshot.exists())throw Error('Missing catalog');
  startLibrary(snapshot.data(),storage);
  document.querySelector('footer').prepend('Hidden titles are saved in this browser. ');
}catch(error){
  status.textContent='Could not open the catalog. Refresh to try again.';
  console.error(error);
}
