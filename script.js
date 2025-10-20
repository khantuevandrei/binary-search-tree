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

  function deleteNode(node, value) {
    if (value === node.data) node = null;
    else if (value < node.data) node.left = deleteNode(node.left, value);
    else node.right = deleteNode(node.right, value);
    return node;
  }

  return { root, insertNode, deleteNode };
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
tree.deleteNode(tree.root, 2);
prettyPrint(tree.root);
