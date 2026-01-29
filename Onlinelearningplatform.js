const users = [
    { id: 1, name: "Ravi", role: "student", active: true },
    { id: 2, name: "Anil", role: "admin", active: true },
    { id: 3, name: "Suman", role: "student", active: false }
  ];
  
  const courses = [
    { id: 101, title: "JavaScript", price: 999, published: true },
    { id: 102, title: "React", price: 1499, published: false },
    { id: 103, title: "Node", price: 1299, published: true }
  ];
  
  const cart = [
    { courseId: 101, qty: 1 },
    { courseId: 103, qty: 2 }
  ];
  
  const roles = {
    admin: ["create", "update", "delete", "view"],
    student: ["view"]
  };
   const activeUsers = users.filter(user => user.active);
   const activeNames = users.filter(user => user.active).map(user => user.name)
   const adminExists = users.some(user => user.role === "admin")
   const findUser = users.find(user => user.id === 2)
   const updateUsers = users.map(user => user.id === 4?{...user, activre: false}:user);
   const publishedCourses = courses.filter(course => course.published)

   const courseInfo = courses.map(course => ({title:course.title,price: course.pric}));
   const totalValue=courses.filter(course => course.published).reduce((sum,course) => sum + course.price, 0)
  //const updatedCourses = [...courses,newCourse]
  //console.log("original",courses)
   //console.log("updated course",updatedCourses)
   console.log("Active users",activeUsers)
   console.log("Active names",activeNames)
   console.log("Admin exists?",adminExists)
   console.log("User found",findUser)
   console.log("Orginal users",users)
   console.log("Updated users",updateUsers)
   console.log("published courses",publishedCourses)
   console.log("courseinfo",courseInfo)
   console.log("totalvalues",totalValue)

  
  
  
  