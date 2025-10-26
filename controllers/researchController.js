// Buglyos Attila, 2025-10-26, II/E

const myName = "Buglyos Attila";

exports.index = (req, res) => {
  res.json({ crud: "read", name: myName, success: true });
};

exports.store = (req, res) => {
  res.json({ crud: "create", name: myName, success: true });
};

exports.update = (req, res) => {
  res.json({ crud: "update", name: myName, success: true });
};

exports.destroy = (req, res) => {
  res.json({ crud: "delete", name: myName, success: true });
};
