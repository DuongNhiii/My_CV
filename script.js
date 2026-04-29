document.querySelectorAll('.menu-item').forEach(item => {  /*Lấy tất cả các phần tử có class menu-item*/  
    item.addEventListener('click', ()=> {/*Thêm sự kiện click cho từng menu item*/    
        alert(`Bạn đã click vào mục: ${item.textContent}`); /*Hiện thông báo với tên mục được click*/
    });
});