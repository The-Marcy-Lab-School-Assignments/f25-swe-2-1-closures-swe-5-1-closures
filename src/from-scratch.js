const makeIdFunc = () => {
  let id = 0;

  const time = (rate) => {
    id++;
    return id
  }

  return time;
}


const makePasswordChecker = (correctPassword) => {
  let times = 0;

  const check = (guess) => {
    let password = correctPassword
    times++
    if (guess === password && times <= 3) {
      return true
    } else if (guess !== password && times <= 3) {
      return false
    } else if (times > 3) {
      return "Account locked"
    }
  }

  return check
};

const makeMultiplier = (multiplier) => {
  let muit = multiplier

  const mapper = (number) => {
    const math = number.map((x) => x * muit)
    return math
  }
  return mapper
};

const makeFilterByLength = (length) => {
  return (number) => {
    return number.filter((num) => num.length <= length)
  }
};


const makeGradeTracker = () => {
  const grades = []
  return {
    addGrade(grade) {
      if (grade >= 0 && grade <= 100) {
        grades.push(grade);
        return true;
      } else {
        return false;
      }
    },
    getAverage() {
      if (grades.length > 0) {
        const total = grades.reduce((acc, curr) => acc + curr, 0);
        return total / grades.length;
      } else {
        return 0;
      }
    }
  }
};

const makeShoppingList = () => {
  const items = []
  return {
    getItems() {
      return [...items]
    },
    addItem(item) {
      items.push(item)
      const length = items.length
      console.log(`${item} successfully added! Now you have ${length} item(s).`)
      return items.length
    },
    removeItem(item) {
      const index = items.indexOf(item);
      if (index === -1) {
        console.log(`${item} not found.`);
        return false;
      }
      items.splice(index, 1);
      console.log(`${item} successfully removed. You now have ${items.length} item(s).`);
      return true;
    }
  }
};

module.exports = {
  makeIdFunc,
  makePasswordChecker,
  makeMultiplier,
  makeFilterByLength,
  makeGradeTracker,
  makeShoppingList,
};
