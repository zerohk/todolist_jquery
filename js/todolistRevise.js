// 本地存储数据格式：
// var todolist = [
//   {
//     title: item1,
//     done: false,
//   },
//   {
//     title: item2,
//     done: false,
//   },
// ];
// 注意localStorage只支持存储字符串类型：JSON.stringify(todolist)

// 可以使用 $.each()来读取本地数组

$(function () {
  // 先从本地存储读取数据加载到数组中
  // 本地不为空时，将本地缓存渲染到列表
  let localTodoList = JSON.parse(localStorage.getItem("todolist") || "[]");
  renderList();
  // 监听输入框回车事件
  $("#title").on("keydown", function (e) {
    // 判断是否是回车，如果是回车则读取输入框的值，并存入本地存储
    if (e.which === 13) {
      e.preventDefault(); // 阻止默认行为
      const title = $(this).val();
      const listObj = { title, done: false };
      localTodoList.push(listObj);
      // 将待办事项存入本地存储
      localStorage.setItem("todolist", JSON.stringify(localTodoList));
      // 清空输入框
      $(this).val("");
      renderList();
    }
  });

  function renderList() {
    // 清空列表 是否可优化?
    $("#todolist").html("");
    $("#donelist").html("");
    // 从本地存储读取数据，并添加到待办事项或已完成事项
    // 为空则返回
    // 确保每次渲染都是最新的本地存储
    localTodoList = JSON.parse(localStorage.getItem("todolist") || "[]");
    countItems();
    if (localTodoList.length === 0) return;
    // 将本地数据根据done的值依次写入待办或已完成

    localTodoList.forEach((itemObj, index) => {
      // done 为false，则添加到 #todolist
      let li = $("<li></li>");
      li.append($(`<input type='checkbox'/>`))
        .append($(`<p>${itemObj.title}</p>`))
        .append($(`<a href="javascript:;" id=${index}></a>`));
      li.find("input").prop("checked", itemObj.done);
      if (itemObj.done) {
        $("#donelist").append(li);
      } else {
        $("#todolist").append(li);
      }
    });
  }

  // 监听 待办事项复选框选中事件
  $("#todolist").on("change", "input[type='checkbox']", function () {
    // 获取ID值
    const id = $(this).siblings("a").attr("id");
    checkboxChange(id);
  });

  // 监听已完成事项复选框事件
  $("#donelist").on("change", "input[type='checkbox']", function () {
    // 获取ID值
    const id = $(this).siblings("a").attr("id");
    checkboxChange(id);
  });

  function checkboxChange(id) {
    // 获取 localTodoList 索引为 id 的对象，将 done 设置为 true
    localTodoList[id].done = !localTodoList[id].done;
    // 删除 localStorage 的 todolist，并更新为最新
    localStorage.removeItem("todolist");
    localStorage.setItem("todolist", JSON.stringify(localTodoList));
    renderList();
  }

  // 监听删除按钮
  $("#todolist").on("click", "a", function () {
    // 获取id
    const id = $(this).attr("id");
    localTodoList = localTodoList.filter((ele, index) => index != id);
    // 清空缓存
    localStorage.removeItem("todolist");
    localStorage.setItem("todolist", JSON.stringify(localTodoList));
    renderList();
  });

  $("#donelist").on("click", "a", function () {
    // 获取id
    const id = $(this).attr("id");
    localTodoList = localTodoList.filter((ele, index) => index != id);
    // 清空缓存
    localStorage.removeItem("todolist");
    localStorage.setItem("todolist", JSON.stringify(localTodoList));
    renderList();
  });

  function countItems() {
    let todoCount = 0;
    let doneCount = 0;
    // 读取localTodoList的话，索引会存在问题，导致计数出现问题：全部删除后会出现计数为1的情况。
    // 所以改用本地存储的数据
    // for (const itemObj of localTodoList) {
    //   if (itemObj.done) doneCount++;
    //   else todoCount++;
    // }
    const newLocalTodoList = JSON.parse(localStorage.getItem("todolist"));
    for (const itemObj of newLocalTodoList) {
      if (itemObj.done) doneCount++;
      else todoCount++;
    }
    $("#todocount").text(todoCount);
    $("#donecount").text(doneCount);
  }
});
