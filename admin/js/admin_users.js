let users = [];

fetch('/pizzacat/api/admin/get_all_users.php')
    .then(res => res.json())
    .then(data => {
        if (!data.success || !Array.isArray(data.users)) {
            throw new Error("Invalid response from server");
        }
        users = data.users;
        appendUsers(users);
    })
    .catch(err => {
        console.error('Failed to load users:', err);
    });

function createUserElement(user) {
    const userDiv = document.createElement('div');
    userDiv.className = 'user';

    const pId = document.createElement('p');
    pId.className = 'user_id';
    pId.textContent = `#${user.user_id}`;
    userDiv.appendChild(pId);

    const pUsername = document.createElement('p');
    pUsername.className = 'user_user';
    pUsername.textContent = user.user_name;
    userDiv.appendChild(pUsername);

    const pDate = document.createElement('p');
    pDate.className = 'user_date';
    pDate.textContent = user.created_at;
    userDiv.appendChild(pDate);

    const detailLinkDiv = document.createElement('div');
    detailLinkDiv.className = 'user_detail_link';

    detailLinkDiv.innerHTML = `
    <a href="/pizzacat/admin/userDetails/${user.user_id}">
       <svg width="20" height="20" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15.25 12.083V15.2497C15.25 15.6696 15.0832 16.0723 14.7863 16.3693C14.4893 16.6662 14.0866 16.833 13.6667 16.833H2.58333C2.16341 16.833 1.76068 16.6662 1.46375 16.3693C1.16681 16.0723 1 15.6696 1 15.2497V4.16634C1 3.74642 1.16681 3.34369 1.46375 3.04676C1.76068 2.74982 2.16341 2.58301 2.58333 2.58301H5.75"
                  stroke="gray" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M9.3125 11.925L16.8333 4.325L13.5083 1L5.9875 8.52083L5.75 12.0833L9.3125 11.925Z"
                  stroke="gray" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </a>
    `;

    userDiv.appendChild(detailLinkDiv);
    return userDiv;
}

function get_data(query) {
    query = query.trim();

    if (query === "") {
        appendUsers(users);
        return;
    }

    const form = new FormData();
    form.append('search', query);

    const ajax = new XMLHttpRequest();
    ajax.onreadystatechange = function () {
        if (ajax.readyState === 4) {
            if (ajax.status === 200) {
                try {
                    const data = JSON.parse(ajax.responseText);
                    if (data.success && Array.isArray(data.users)) {
                        appendUsers(data.users);
                    } else {
                        appendUsers([]);
                    }
                } catch {
                    appendUsers([]);
                }
            } else {
                console.error("Search failed:", ajax.status);
            }
        }
    };

    ajax.open('POST', '../api/admin/search_users.php', true);
    ajax.send(form);
}


function appendUsers(userList) {
    const container = document.querySelector('.users-container');
    container.innerHTML = "";
    userList.forEach(user => {
        const userDiv = createUserElement(user);
        container.appendChild(userDiv);
    });
}
