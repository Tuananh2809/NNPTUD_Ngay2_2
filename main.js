async function getData() {
    try {
        let res = await fetch('http://localhost:3000/posts');
        let posts = await res.json();
        let body = document.getElementById('table_body');
        body.innerHTML = '';
        for (const post of posts) {
            // Kiểm tra nếu post bị soft delete
            const isDeleted = post.isDeleted === true;
            const titleDisplay = isDeleted ? `<span style="text-decoration: line-through;">${post.title}</span>` : post.title;
            const rowStyle = isDeleted ? "background-color: #f0f0f0;" : "";
            
            body.innerHTML += `<tr style="${rowStyle}">
                <td>${post.id}</td>
                <td>${titleDisplay}</td>
                <td>${post.views}</td>
                <td><input type='submit' value='Delete' onclick='Delete(${post.id})'></td>
            </tr>`
        }
    } catch (error) {
        console.log(error);
    }
}
async function Save() {
    let id = document.getElementById('txt_id').value;
    let title = document.getElementById('txt_title').value;
    let views = document.getElementById('txt_views').value;
    let getItem = await fetch('http://localhost:3000/posts/' + id);
    if (getItem.ok) {
        //edit
        let res = await fetch('http://localhost:3000/posts/'+id, {
            method: 'PUT',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: title,
                views: views
            })
        })
        if (res.ok) {
            console.log("thanh cong");
            getData();
        }
    } else {
        //create
        // Tìm maxId để auto-increment
        let res = await fetch('http://localhost:3000/posts');
        let posts = await res.json();
        let maxId = Math.max(...posts.map(p => parseInt(p.id) || 0), 0);
        let newId = (maxId + 1).toString();
        
        let createRes = await fetch('http://localhost:3000/posts', {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                id: newId,
                title: title,
                views: views,
                isDeleted: false
            })
        })
        if (createRes.ok) {
            console.log("thanh cong");
            document.getElementById('txt_id').value = '';
            document.getElementById('txt_title').value = '';
            document.getElementById('txt_views').value = '';
            getData();
        }
    }
}
async function Delete(id) {
    // Soft delete: chỉ set isDeleted = true thay vì xóa
    let res = await fetch('http://localhost:3000/posts/' + id, {
        method: 'PATCH',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            isDeleted: true
        })
    })
    if (res.ok) {
        console.log("xoa thanh cong");
        getData();
    }
}
getData();

