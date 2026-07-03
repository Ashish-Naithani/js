const myLibrary = [];

function Book(title, author, page,read) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.page = page;
  this.read=read;
}

function addBookToLibrary(title, author, page,read) {
  const b1 = new Book(title, author, page, read);
  myLibrary.push(b1);
  console.log(myLibrary);
}

addBookToLibrary('Godan', 'Munshi PremChand', 600,'yes');
addBookToLibrary('The Adventure to the Mountain', 'Enid Blyton', 250,'no');

console.log(myLibrary);
function show_books(){
  document.getElementById("new_bk").style.display="none";
  document.getElementById("show_bk").style.display="none";
  let txt="";
  for (const book of myLibrary) {
    txt += `
      <hr>
      <div>
        <h3>${book.title}</h3>
        <p>Author: ${book.author}</p>
        <p>Pages: ${book.page}</p>
        <p>Read: ${book.read}</p>
      </div>
      <button type="button" onclick="del_book('${book.id}')" id="dl_bk">Delete this Book </button>
    `;
  }
  document.getElementById("c_bk").innerHTML = txt;
}

function sd_val(){
  /*;*/
  const t1=document.getElementById("tit").value;
  const t2=document.getElementById("aut").value;
  const t3=Number(document.getElementById("pg").value);
  const t4=document.getElementById("rd").value;
  addBookToLibrary(t1,t2,t3,t4);
}

function add_bk() {
    document.getElementById("form").innerHTML = `
        <form>
            <label>Title</label>
            <input type="text" id="tit"><br>

            <label>Author</label>
            <input type="text" id="aut"><br>

            <label>Pages</label>
            <input type="number" id="pg"><br>

            <label>Read?</label>
            <input type="text" id="rd"><br>

            <button type="button" onclick="sd_val()">
                Add Book
            </button>
        </form>
    `;
    document.getElementById("new_bk").style.display="none";

}

function del_book(id){
  const index = myLibrary.findIndex(book => book.id === id);

  if (index !== -1) {
      myLibrary.splice(index, 1);
  }
  show_books();
}











