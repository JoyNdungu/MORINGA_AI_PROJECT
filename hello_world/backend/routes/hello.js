const express = require('express');
const router = express.Router();

const helloWorldSnippets = {
  Java: `public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello World");
    }
}`,
  Python: `print("Hello World")`,
  JavaScript: `console.log("Hello World");`,
  "C++": `#include <iostream>
using namespace std;
int main() {
    cout << "Hello World" << endl;
    return 0;
}`,
  Go: `package main
import "fmt"
func main() {
    fmt.Println("Hello World")
}`
};

router.get('/:language', (req, res) => {
  const lang = req.params.language;
  if (helloWorldSnippets[lang]) {
    res.json({ code: helloWorldSnippets[lang] });
  } else {
    res.status(404).json({ error: "Language not supported!" });
  }
});

module.exports = router;