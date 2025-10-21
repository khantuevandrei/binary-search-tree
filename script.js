function createNode(data, left = null, right = null) {
  return { data, left, right };
}

function createTree(array) {
  const root = buildTree(array);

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
    if (node.data > value) return (node.left = findNode(node.left, value));
    else if (node.data < value)
      return (node.right = findNode(node.right, value));
    else return node;
  }

  function inOrderForEach(node, cb) {
    if (!cb) throw new Error("Provide a callback");
    let queue = [];
    //visit node, print it & enqueue its children
    if (node.left) levelOrderForEach(node.left, cb);
    cb(node);
    if (node.right) levelOrderForEach(node.right, cb);
  }

  function print(item) {
    console.log(item.data);
  }

  return { root, insertNode, deleteNode, findNode, inOrderForEach, print };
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

const array = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
const tree = createTree(array);

tree.insertNode(tree.root, 2);
prettyPrint(tree.root);
