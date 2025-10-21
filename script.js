function createNode(data, left = null, right = null) {
  return { data, left, right };
}

function createTree(array) {
  let root = buildTree(array);

  function insertNode(node, value) {
    if (node === null) return createNode(value);
    if (value < node.data) node.left = insertNode(node.left, value);
    else node.right = insertNode(node.right, value);
    return node;
  }
  //helper function to find a replacement node
  //go to the right & find the smallest value,
  //which will be all the way left in that subtree
  function getSuccessor(node) {
    node = node.right;
    while (node != null && node.left != null) node = node.left;
    return node;
  }

  function deleteNode(node, value) {
    if (node === null) return node;
    if (node.data > value) node.left = deleteNode(node.left, value);
    else if (node.data < value) node.right = deleteNode(node.right, value);
    else {
      //node with 0 or 1 child
      if (node.left === null) return node.right;
      if (node.right === null) return node.left;
      //node with 2 children
      const successor = getSuccessor(node);
      node.data = successor.data;
      node.right = deleteNode(node.right, successor.data);
    }
    return node;
  }

  function findNode(node, value) {
    if (node === null) return node;
    if (node.data > value) return findNode(node.left, value);
    else if (node.data < value) return findNode(node.right, value);
    return node;
  }

  function levelOrderForEach(node, cb) {
    if (!cb) throw new Error("Provide a callback");
    if (node === null) return;
    let queue = [];
    queue.push(node);

    while (queue.length > 0) {
      cb(queue[0]);
      if (queue[0].left) queue.push(queue[0].left);
      if (queue[0].right) queue.push(queue[0].right);
      queue.shift();
    }
  }

  function inOrderForEach(node, cb) {
    if (!cb) throw new Error("Provide a callback");
    if (node.left) inOrderForEach(node.left, cb);
    cb(node);
    if (node.right) inOrderForEach(node.right, cb);
  }

  function preOrderForEach(node, cb) {
    if (!cb) throw new Error("Provide a callback");
    cb(node);
    if (node.left) preOrderForEach(node.left, cb);
    if (node.right) preOrderForEach(node.right, cb);
  }

  function postOrderForEach(node, cb) {
    if (!cb) throw new Error("Provide a callback");
    if (node.left) postOrderForEach(node.left, cb);
    if (node.right) postOrderForEach(node.right, cb);
    cb(node);
  }

  function print(item) {
    console.log(item.data);
  }

  //find number of edges in the longest path from that node to a leaf node
  function height(value) {
    let node = findNode(tree.root, value);
    if (node === null) return null;
    const height = findHeight(node);
    return height - 1;
  }

  function findHeight(node) {
    if (node === null) return 0;
    let heightLeft = findHeight(node.left);
    let heightRight = findHeight(node.right);
    return heightLeft > heightRight ? heightLeft + 1 : heightRight + 1;
  }

  //find depth of the node containing the given value
  function depth(value) {
    let node = findNode(tree.root, value);
    if (node === null) return null;
    const depth = findDepth(tree.root, value);
    return depth - 1;
  }

  function findDepth(node, value) {
    if (node === null) return node;
    let depth = 0;
    if (node.data > value) depth = findDepth(node.left, value);
    else if (node.data < value) depth = findDepth(node.right, value);
    return depth + 1;
  }

  function isBalanced(node) {
    const result = checkBalance(node);
    return result.isBalanced;
  }

  function checkBalance(node) {
    if (node === null) return { isBalanced: true, height: 0 };
    const left = checkBalance(node.left);
    const right = checkBalance(node.right);
    //if either is unbalanced
    if (!left.isBalanced || !right.isBalanced)
      return { isBalanced: false, height: 0 };
    //if height differs too much
    if (Math.abs(left.height - right.height) > 1)
      return { isBalanced: false, height: 0 };
    //if all good, then return the new height
    const currentHeight = Math.max(left.height, right.height) + 1;
    return { isBalanced: true, height: currentHeight };
  }

  function rebalance() {
    const newArray = [];
    levelOrderForEach(tree.root, (item) => {
      newArray.push(item.data);
    });
    tree.root = buildTree(newArray);
  }

  return {
    root,
    insertNode,
    deleteNode,
    findNode,
    levelOrderForEach,
    inOrderForEach,
    preOrderForEach,
    postOrderForEach,
    print,
    height,
    depth,
    isBalanced,
    rebalance,
  };
}

function compareNumbers(a, b) {
  return a - b;
}

function buildTree(array) {
  //sort and remove duplicates
  const sorted = array
    .sort(compareNumbers)
    .filter((item, index) => array.indexOf(item) === index);
  //set bounds
  const start = 0;
  const end = sorted.length - 1;
  const mid = Math.floor((start + end) / 2);
  //base case
  if (start > end) return null;
  //turn sorted into balanced binary tree
  return createNode(
    sorted[mid],
    buildTree(sorted.slice(start, mid)),
    buildTree(sorted.slice(mid + 1, end + 1))
  );
}

const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null) {
    return;
  }
  if (node.right !== null) {
    prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
  }
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
  if (node.left !== null) {
    prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
  }
};

function makeRandomArray(num) {
  const result = [];
  for (let i = 0; i < num; i++) {
    result.push(Math.floor(Math.random() * 100));
  }
  return result;
}

const tree = createTree(makeRandomArray(20));

prettyPrint(tree.root);

console.log(tree.isBalanced(tree.root));

console.log(tree.levelOrderForEach(tree.root, tree.print));
console.log(tree.postOrderForEach(tree.root, tree.print));
console.log(tree.preOrderForEach(tree.root, tree.print));

tree.insertNode(tree.root, 101);
tree.insertNode(tree.root, 120);
tree.insertNode(tree.root, 133);

prettyPrint(tree.root);

console.log(tree.isBalanced(tree.root));

tree.rebalance();

prettyPrint(tree.root);

console.log(tree.isBalanced(tree.root));

tree.levelOrderForEach(tree.root, tree.print);
tree.postOrderForEach(tree.root, tree.print);
tree.preOrderForEach(tree.root, tree.print);
