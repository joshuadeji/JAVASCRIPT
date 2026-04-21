function myFunction() {
    let a = document.createElement('li');
    let userInput = document.getElementById('item').value;
    let b = document.createTextNode(userInput);
    a.appendChild(b);

    let d = document.createElement('span');
    let e = document.createTextNode('\u00D7'); // FIXED
    d.appendChild(e);
    d.className = 'close';
    d.title = 'close';
    d.style.cursor = 'pointer';
    d.style.color = 'white';
    d.style.background = 'red';
    a.appendChild(d);
    document.querySelector('.page').appendChild(a);

    let f = document.getElementsByClassName('close');

    for (let i = 0; i < f.length; i++) {
        f[i].onclick = function () {
            let div = this.parentElement;
            div.style.display = 'none';
        }
    }
}