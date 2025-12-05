
        // 菜品数据（新增图片地址）
        const dishesData = [
            // 汤类
            { id: 1, name: "番茄鸡蛋汤", category: "soup", flavors: ["原味", "微辣", "酸甜"], img: "https://ts1.tc.mm.bing.net/th/id/OIP-C.hegAMYDuvSlLobUrAw9WKQHaJF?w=160&h=211&c=8&rs=1&qlt=90&o=6&cb=ucfimg1&pid=3.1&rm=2&ucfimg=1" },
            { id: 2, name: "排骨汤", category: "soup", flavors: ["原味", "玉米味", "莲藕味"], img: "https://ts1.tc.mm.bing.net/th/id/OIP-C.6FMY7LatEWFv1j51rRVNLQHaEu?w=260&h=211&c=8&rs=1&qlt=90&o=6&cb=ucfimg1&dpr=1.1&pid=3.1&rm=2&ucfimg=1" },
            { id: 3, name: "鸡汤", category: "soup", flavors: ["原味", "香菇味", "枸杞味"], img: "https://ts1.tc.mm.bing.net/th/id/OIP-C.cRDSgw2qJVTt_CQqhBq1VAAAAA?w=240&h=211&c=8&rs=1&qlt=90&o=6&cb=ucfimg1&pid=3.1&rm=2&ucfimg=1" },
            { id: 4, name: "紫菜汤", category: "soup", flavors: ["原味"], img: "https://ts1.tc.mm.bing.net/th/id/OIP-C.Uc7jAXFQX7iqmANbAfihwAHaEK?w=263&h=211&c=8&rs=1&qlt=90&o=6&cb=ucfimg1&dpr=1.8&pid=3.1&rm=2&ucfimg=1" },
            // 干锅
            { id: 4, name: "干锅牛蛙", category: "drypot", flavors: ["微辣", "中辣", "特辣"], img: "https://ts1.tc.mm.bing.net/th/id/OIP-C.r8saju2BrRrDZgU5ZPapwgHaE7?w=240&h=211&c=8&rs=1&qlt=90&o=6&cb=ucfimg1&pid=3.1&rm=2&ucfimg=1" },
            { id: 5, name: "干锅肥肠", category: "drypot", flavors: ["微辣", "中辣", "特辣", "五香"], img: "https://ts1.tc.mm.bing.net/th/id/OIP-C.IfVZGpDwugJuWBvqFD297QHaE8?w=204&h=128&c=8&rs=1&qlt=90&o=6&cb=ucfimg1&pid=3.1&rm=2&ucfimg=1" },
            { id: 6, name: "干锅鸡杂", category: "drypot", flavors: ["微辣", "麻辣", "酸辣"], img: "https://tse4-mm.cn.bing.net/th/id/OIP-C.qmbQyFNFbaj3-NkQg-4MFgHaE8?w=246&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1" },
            // 炒菜
            { id: 7, name: "青椒炒肉", category: "stirfry", flavors: ["微辣", "中辣", "不辣"], img: "https://tse4-mm.cn.bing.net/th/id/OIP-C.VAaVKc74mXhH3ASKrGrZqgHaEJ?w=271&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1" },
            { id: 8, name: "番茄炒蛋", category: "stirfry", flavors: ["原味", "酸甜", "咸鲜"], img: "https://tse1-mm.cn.bing.net/th/id/OIP-C.2562NGw60Hcyf7_VrNPyOQHaFa?w=247&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1" },
            { id: 9, name: "麻婆豆腐", category: "stirfry", flavors: ["微辣", "中辣", "特辣"], img: "https://tse1-mm.cn.bing.net/th/id/OIP-C.09GZTHe-lwPCKp7hWa4gRAHaE6?w=282&h=187&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1" },
            // 主食
            { id: 10, name: "主食", category: "staple", flavors: ["白米饭", "炒饭", "稀饭"], img: "https://tse2-mm.cn.bing.net/th/id/OIP-C.mgXGnttAOQ4czy7kVk-3hgHaE7?w=263&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1" },
            // 凉菜
            { id: 13, name: "拍黄瓜", category: "cold", flavors: ["微辣", "麻辣", "酸甜"], img: "https://tse1-mm.cn.bing.net/th/id/OIP-C.ExyNPsN31zAyKhyZcGneJQHaFN?w=250&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1" },
            { id: 14, name: "凉拌皮蛋", category: "cold", flavors: ["微辣", "酸辣", "原味"], img: "https://tse1-mm.cn.bing.net/th/id/OIP-C.Pvc_gGVnjy8Olt9YT5liNgHaFj?w=282&h=212&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1" },
            { id: 15, name: "猪头肉", category: "cold", flavors: ["微辣", "中辣", "特辣"], img: "https://tse3-mm.cn.bing.net/th/id/OIP-C.lr1FlTpKOYkUAWEjK9TRWQHaE7?w=284&h=189&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1" },
            // 饮料
            { id: 16, name: "可乐", category: "drink", flavors: ["原味", "无糖"], img: "https://tse1-mm.cn.bing.net/th/id/OIP-C.N_qycw8cGloGXenMk0naJAHaE8?w=256&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1" },
            { id: 17, name: "雪碧", category: "drink", flavors: ["原味"], img: "https://tse3-mm.cn.bing.net/th/id/OIP-C.TGf0QRMC7fUIlbUVWIrkLQHaHa?w=166&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1" },
            { id: 18, name: "橙汁", category: "drink", flavors: ["原味", "加冰"], img: "https://tse4-mm.cn.bing.net/th/id/OIP-C.bOcKT2G5wtIbVRgxY3_X0gHaGE?w=242&h=198&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1" },
              { id: 19, name: "凉白开", category: "drink", flavors: ["热", "常温","加冰"], img: "https://tse4-mm.cn.bing.net/th/id/OIP-C.DZGJJIAlnMtrXBwoSBpsigHaK-?w=123&h=182&c=7&r=0&o=7&cb=ucfimg2&dpr=1.8&pid=1.7&rm=3&ucfimg=1" }
        ];

        // 购物车数据
        let cartItems = [];

        // DOM元素
        const dishesContainer = document.getElementById('dishesContainer');
        const cartList = document.getElementById('cartList');
        const cartTotal = document.getElementById('cartTotal');
        const randomDishBtn = document.getElementById('randomDishBtn');
        const categoryTabs = document.querySelectorAll('.category-tab');

        // 初始化菜品列表
        function initDishes() {
            dishesContainer.innerHTML = '';
            dishesData.forEach(dish => {
                const dishCard = document.createElement('div');
                dishCard.className = 'dish-card';
                dishCard.dataset.category = dish.category;
                
                // 创建口味选择下拉框
                let flavorOptions = '';
                dish.flavors.forEach(flavor => {
                    flavorOptions += `<option value="${flavor}">${flavor}</option>`;
                });

                // 新增菜品图片展示
                dishCard.innerHTML = `
                    <img src="${dish.img}" alt="${dish.name}" class="dish-img">
                    <div class="dish-name">${dish.name}</div>
                    <select class="flavor-select" data-dish-id="${dish.id}">
                        ${flavorOptions}
                    </select>
                    <button class="add-btn" data-dish-id="${dish.id}">加入菜单</button>
                `;
                
                dishesContainer.appendChild(dishCard);
            });

            // 绑定添加菜品事件
            bindAddToCartEvents();
        }

        // 绑定添加到购物车事件
        function bindAddToCartEvents() {
            const addButtons = document.querySelectorAll('.add-btn');
            addButtons.forEach(btn => {
                btn.addEventListener('click', function() {
                    const dishId = parseInt(this.dataset.dishId);
                    const flavorSelect = document.querySelector(`.flavor-select[data-dish-id="${dishId}"]`);
                    const selectedFlavor = flavorSelect.value;
                    addToCart(dishId, selectedFlavor);
                });
            });
        }

        // 添加菜品到购物车
        function addToCart(dishId, flavor) {
            const dish = dishesData.find(item => item.id === dishId);
            if (!dish) return;

            // 添加到购物车数组
            cartItems.push({
                id: Date.now(), // 唯一标识
                dishId: dish.id,
                name: dish.name,
                flavor: flavor
            });

            // 更新购物车UI
            updateCartUI();
            
            // 添加成功提示
            alert(`✅ ${dish.name}（${flavor}）已加入菜单！`);
        }

       function addRandomDish() {
    // 随机选一道菜
    const randomIndex = Math.floor(Math.random() * dishesData.length);
    const randomDish = dishesData[randomIndex];
    
    // 随机选一个口味（修复：使用菜品自身的口味数组长度生成索引）
    const randomFlavorIndex = Math.floor(Math.random() * randomDish.flavors.length);
    const randomFlavor = randomDish.flavors[randomFlavorIndex];  // 这里之前错误地使用了randomIndex
    
    // 添加到购物车
    addToCart(randomDish.id, randomFlavor);
}


        // 更新购物车UI
        function updateCartUI() {
            cartList.innerHTML = '';

            if (cartItems.length === 0) {
                cartList.innerHTML = '<li class="empty-cart">暂无菜品，快来添加吧～</li>';
                cartTotal.textContent = '总计：0 道菜品';
                return;
            }

            // 渲染购物车菜品
            cartItems.forEach(item => {
                const cartItem = document.createElement('li');
                cartItem.className = 'cart-item';
                cartItem.innerHTML = `
                    <span>${item.name}（${item.flavor}）</span>
                    <button class="remove-btn" data-cart-id="${item.id}">删除</button>
                `;
                cartList.appendChild(cartItem);
            });

            // 更新总计
            cartTotal.textContent = `总计：${cartItems.length} 道菜品`;

            // 绑定删除事件
            bindRemoveCartItemEvents();
        }

        // 绑定删除购物车项事件
        function bindRemoveCartItemEvents() {
            const removeButtons = document.querySelectorAll('.remove-btn');
            removeButtons.forEach(btn => {
                btn.addEventListener('click', function() {
                    const cartId = parseInt(this.dataset.cartId);
                    cartItems = cartItems.filter(item => item.id !== cartId);
                    updateCartUI();
                });
            });
        }

        // 切换菜品分类
        function initCategoryTabs() {
            categoryTabs.forEach(tab => {
                tab.addEventListener('click', function() {
                    // 移除所有active类
                    categoryTabs.forEach(t => t.classList.remove('active'));
                    // 添加当前active类
                    this.classList.add('active');
                    
                    const category = this.dataset.category;
                    const dishCards = document.querySelectorAll('.dish-card');
                    
                    dishCards.forEach(card => {
                        if (category === 'all' || card.dataset.category === category) {
                            card.style.display = 'flex'; // 修改为flex以适配图片布局
                        } else {
                            card.style.display = 'none';
                        }
                    });
                });
            });
        }

        // 初始化所有功能
        function init() {
            initDishes();
            initCategoryTabs();
            
            // 绑定随机菜品按钮事件
            randomDishBtn.addEventListener('click', addRandomDish);
        }

        // 页面加载完成后初始化
        window.addEventListener('DOMContentLoaded', init);
