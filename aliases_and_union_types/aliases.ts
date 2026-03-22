type ID = number | string | boolean;

function printId(id: ID){
  console.log(" Your ID is: " + id);
}
printId(101);
printId("ABC123");
printId(true)