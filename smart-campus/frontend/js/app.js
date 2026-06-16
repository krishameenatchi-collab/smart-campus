// Initialize data structures
const userTable = new HashTable();
const navStack  = new Stack();
const bookingQueue = new Queue();
const emergencyQueue = new PriorityQueue();
const eventList = new LinkedList();
const resourceTree = new AVLTree();

// Campus graph setup
const campusGraph = new CampusGraph();
['Library','CSE Block','Canteen','Admin Office','Lab Block','Hostel','Sports Ground']
  .forEach(loc => campusGraph.addLocation(loc));
campusGraph.addPath('Library',     'CSE Block',    100);
campusGraph.addPath('CSE Block',   'Canteen',       60);
campusGraph.addPath('Canteen',     'Lab Block',     80);
campusGraph.addPath('Admin Office','Lab Block',     50);
campusGraph.addPath('Library',     'Hostel',       120);
campusGraph.addPath('Canteen',     'Sports Ground', 90);
campusGraph.addPath('CSE Block',   'Admin Office',  70);

// Sample users in hash table
userTable.set('admin',  'admin123');
userTable.set('sakshi', 'campus2024');
userTable.set('krish',  'pass123');

// Sample resources in AVL tree
resourceTree.add('Computer Lab 1',    { type:'Lab',  capacity:40, status:'available' });
resourceTree.add('Computer Lab 2',    { type:'Lab',  capacity:40, status:'occupied'  });
resourceTree.add('Seminar Hall A',    { type:'Hall', capacity:80, status:'available' });
resourceTree.add('Conference Room',   { type:'Room', capacity:20, status:'booked'    });
resourceTree.add('Library Reading Room', { type:'Room', capacity:100, status:'available' });

// Sample events in linked list
eventList.insertAtTail({ title:'DSA Workshop',        date:'2026-06-12', venue:'Seminar Hall A', time:'10:00 AM' });
eventList.insertAtTail({ title:'Placement Drive',     date:'2026-06-12', venue:'Auditorium',     time:'2:00 PM'  });
eventList.insertAtTail({ title:'Cultural Fest',       date:'2026-06-13', venue:'Open Ground',    time:'All day'  });
eventList.insertAtTail({ title:'Project Submissions', date:'2026-06-15', venue:'Seminar Hall B', time:'9:00 AM'  });

// Auth functions
function login(username, password) {
  const stored = userTable.get(username);
  if (stored === password) {
    navStack.push({ location: 'Login Page', time: new Date().toLocaleTimeString() });
    return { success: true, user: username };
  }
  return { success: false, message: 'Invalid credentials' };
}

function logout() {
  navStack.clear();
  alert('Logged out successfully');
  window.location.href = 'index.html';
}

// Navigation functions
function navigate(from, to) {
  const path = campusGraph.findRoute(from, to);
  if (path) {
    navStack.push({ location: to, time: new Date().toLocaleTimeString() });
  }
  return path;
}

// Booking functions
function addBooking(resource, time, user) {
  const booking = { resource, time, user, id: Date.now() };
  bookingQueue.enqueue(booking);
  return booking;
}

function addEmergency(description, priority) {
  const request = { description, priority, time: new Date().toLocaleTimeString() };
  emergencyQueue.enqueue(request, priority);
  return request;
}
