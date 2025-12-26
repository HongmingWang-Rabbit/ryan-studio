// 获取DOM元素
    const menuToggle = document.getElementById('menuToggle');
    const sideMenu = document.getElementById('sideMenu');
    const menuBackdrop = document.getElementById('menuBackdrop');
    const textElements = document.querySelectorAll('[data-animation="text"]');
    const menuButtons = document.querySelectorAll('.menu-button-primary'); // 含二级菜单的一级按钮
    const primaryLinks = document.querySelectorAll('.menu-link-primary'); // 无二级菜单的一级链接
    const secondaryLinks = document.querySelectorAll('.menu-link-secondary'); // 二级链接
    
    // 菜单状态变量
    let isMenuOpen = false;
    let animationTimer = null;

    // 重置文字元素状态
    function resetTextElements() {
      textElements.forEach(element => {
        element.classList.remove('animate-text-slide-in', 'animate-text-slide-out');
        element.classList.add('text-element');
      });
    }

    // 文字滑入动画
    function animateTextIn() {
      resetTextElements();
      textElements.forEach((element, index) => {
        setTimeout(() => {
          element.classList.add('animate-text-slide-in');
        }, 30 + (index * 15));
      });
    }

    // 文字滑出动画
    function animateTextOut() {
      textElements.forEach(element => {
        element.classList.remove('animate-text-slide-in');
        element.classList.add('animate-text-slide-out');
      });
    }

    // 切换菜单显示/隐藏
    function toggleMenu() {
      if (isMenuOpen) {
        // 关闭菜单：文字滑出→菜单滑出→遮罩隐藏
        animateTextOut();
        setTimeout(() => {
          sideMenu.classList.remove('menu-open');
          sideMenu.classList.add('menu-close');
        }, 100);
        setTimeout(() => {
          menuBackdrop.classList.remove('backdrop-visible');
        }, 200);
        menuToggle.classList.remove('btn-close-active');
        document.body.style.overflow = '';
        closeAllSubmenus(); // 关闭所有菜单，箭头复位
        clearTimeout(animationTimer);
      } else {
        // 打开菜单：遮罩显示→菜单滑入→文字滑入
        menuBackdrop.classList.add('backdrop-visible');
        sideMenu.classList.remove('menu-close');
        sideMenu.classList.add('menu-open');
        animationTimer = setTimeout(() => {
          animateTextIn();
        }, 100);
        menuToggle.classList.add('btn-close-active');
        document.body.style.overflow = 'hidden';
      }
      isMenuOpen = !isMenuOpen;
    }

    // 关闭所有二级菜单（箭头复位+清除所有active，与动画节奏同步）
    function closeAllSubmenus() {
      const allSubmenus = document.querySelectorAll('.submenu');
      const allChevrons = document.querySelectorAll('.menu-chevron');
      
      // 关闭所有菜单（触发收缩动画）
      allSubmenus.forEach(submenu => submenu.classList.remove('submenu-open'));
      
      // 箭头立即复位（关键修复：取消延迟，确保视觉同步）
      allChevrons.forEach(chevron => chevron.classList.remove('chevron-rotate'));
      
      // 清除所有active状态（延迟0.4s，与收缩动画结束同步）
      setTimeout(() => {
        clearAllActiveStates();
      }, 200);
    }

    // 清除所有选中状态
    function clearAllActiveStates() {
      menuButtons.forEach(btn => btn.classList.remove('active'));
      primaryLinks.forEach(link => link.classList.remove('active'));
      secondaryLinks.forEach(link => link.classList.remove('active'));
    }

    // 核心：含二级菜单的一级项点击处理（箭头翻转同步修复）
    function handleMenuButtonClick(button, submenu) {
      const isActive = button.classList.contains('active');
      const chevron = button.querySelector('.menu-chevron');
      
      // 先关闭其他所有菜单+清除其他active（仅保留当前按钮的状态切换）
      menuButtons.forEach(otherBtn => {
        if (otherBtn !== button) {
          // 其他按钮的active状态立即清除
          otherBtn.classList.remove('active');
          // 其他按钮的箭头立即复位（关键修复：取消延迟）
          const otherChevron = otherBtn.querySelector('.menu-chevron');
          if (otherChevron) {
            otherChevron.classList.remove('chevron-rotate');
          }
          // 其他菜单关闭（触发收缩动画）
          const otherSubmenu = otherBtn.nextElementSibling;
          if (otherSubmenu && otherSubmenu.classList.contains('submenu')) {
            otherSubmenu.classList.remove('submenu-open');
          }
        }
      });
      primaryLinks.forEach(link => link.classList.remove('active'));
      secondaryLinks.forEach(link => link.classList.remove('active'));
      
      if (isActive) {
        // 情况1：当前已active → 立即关闭菜单+箭头向下复位（关键修复）
        button.classList.remove('active');
        submenu.classList.remove('submenu-open');
        chevron.classList.remove('chevron-rotate'); // 箭头立即复位，无延迟
      } else {
        // 情况2：当前未active → 立即添加active+展开菜单+箭头向上翻转（关键修复）
        button.classList.add('active');
        submenu.classList.add('submenu-open');
        chevron.classList.add('chevron-rotate'); // 箭头立即翻转，与菜单展开同步
      }
    }

    // 无二级菜单的一级项点击处理
    function handlePrimaryLinkClick(link) {
      // 延迟清除active，与菜单收缩动画同步
      setTimeout(() => {
        clearAllActiveStates();
        link.classList.add('active');
      }, 400);
      closeAllSubmenus(); // 关闭所有菜单，箭头复位
    }

    // 二级菜单点击处理
    function handleSecondaryLinkClick(link, parentButton) {
      clearAllActiveStates();
      parentButton.classList.add('active'); // 父级保持active
      link.classList.add('active'); // 选中当前二级项
      // 父级箭头保持向上（关键修复：确保箭头状态正确）
      const chevron = parentButton.querySelector('.menu-chevron');
      chevron.classList.add('chevron-rotate');
    }

    // 事件监听
    menuToggle.addEventListener('click', toggleMenu);
    menuBackdrop.addEventListener('click', toggleMenu);

    // 含二级菜单的一级项点击（核心交互）
    menuButtons.forEach((button, index) => {
      const submenu = document.getElementById(`submenu${index + 1}`);
      button.addEventListener('click', (e) => {
        e.stopPropagation();
        handleMenuButtonClick(button, submenu);
      });
    });

    // // 无二级菜单的一级项点击
    // primaryLinks.forEach(link => {
    //   link.addEventListener('click', (e) => {
    //     e.preventDefault();
    //     e.stopPropagation();
    //     handlePrimaryLinkClick(link);
    //   });
    // });

    // // 二级菜单点击
    // secondaryLinks.forEach(link => {
    //   link.addEventListener('click', (e) => {
    //     e.preventDefault();
    //     e.stopPropagation();
    //     const parentLi = link.closest('.menu-item').parentNode.closest('.menu-item');
    //     const parentButton = parentLi.querySelector('.menu-button-primary');
    //     handleSecondaryLinkClick(link, parentButton);
    //   });
    // });

    // 响应式处理
    function handleResize() {
      if (window.innerWidth < 640) {
        sideMenu.style.width = '85%';
      } else {
        sideMenu.style.width = '400px';
      }
    }
    handleResize();
    window.addEventListener('resize', handleResize);

    // 页面加载初始化
    window.addEventListener('load', resetTextElements);