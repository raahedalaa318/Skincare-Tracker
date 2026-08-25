// getting refrences to the html elements we'll work with
const productNameInput = document.getElementById('product_name');
const productCateroryInput = document.getElementById('product_category');
const productFrequencyInput = document.getElementById('product_frequency');
const productExpiryInput = document.getElementById('product_expiry');
const addBtn = document.getElementById('add_btn');
const productsTableBody = document.querySelector('#products_table tbody');
const routineList = document.getElementById('routine_list');
// this array will hold all our products in memory
let products =[];

function addProduct(){
    // read value from the form
    const name = productNameInput.value.trim();
    const category = productCateroryInput.value;
    const frequency = parseInt(productFrequencyInput.value);
    const expiry = productExpiryInput.value;

    // basic validation
    if(name === ''|| isNaN(frequency)||frequency<=0){
        alert('please enter a vaild product name and frequency.');
    }



    const newProduct ={
        id: Date.now(),
        name: name,
        category: category,
        frequency: frequency,
        expiry: expiry,
        lastUsed:null
    
    }; 

    // add it to our array
    products.push(newProduct);

    //clear the form
    productNameInput.value='';
    productFrequencyInput.value='';
    productExpiryInput.value='';

    // refresh what's shown on the page
    renderProducts();
}

addBtn.addEventListener('click',addProduct);

function renderProducts(){
    // clear the table first
    productsTableBody.innerHTML ='';
    // loop through every product and create a row for it 
    products.forEach(function(product){
        const row = document.createElement('tr');

        row.innerHTML=`
        <td>${product.name}</td>
        <td>${product.category}</td>
        <td>${product.frequency}</td>
        <td>${product.expiry||'-'}</td>
        <td>
            <button onclick="markAsUsed(${product.id})">Used Today</button>
            <button onclick="deletProduct(${product.id})">Delete</button>
        </td>
        `;
        productsTableBody.appendChild(row);
    });
    renderTodayRoutine();
}

function renderTodayRoutine(){
    routineList.innerHTML='';
    const todaysProducts = products.filter(function(product){
        if(product.lastUsed=== null){
            return true;
        }
        const daysSinceLastUse = Math.floor(
            (new Date()-new Date(product.lastUsed))/(1000*60*60*24)
        );
        return daysSinceLastUse>=product.frequency;

    });
    if(todaysProducts.length===0){
        routineList.innerHTML ='<li>No product due today</li>';
        return;
    }
    todaysProducts.forEach(function(product){
        const item = document.createElement('li');
        item.textContent=`${product.name}(${product.category})`;
        routineList.appendChild(item);
    });
}
function markAsUsed(productId){
    const product = products.find(function(p){
        return p.id === productId;
    });
    if(product){
        product.lastUsed =new Date().toISOString().split('T')[0];
        renderProducts();
    }
}

function deletProduct(productId){
    const confirmDelete = confirm('Are you sure to delete this product?');
    if(!confirmDelete){
        return;
    }
    products = products.filter(function(p){
        return p.id!==productId;
    });

    renderProducts();
}