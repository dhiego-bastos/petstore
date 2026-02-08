export function generatePet(status) {
    const id = Date.now(); 
    return {
      id: id,
      category: {
        id: id,
        name: `Dogs ${id}`
      },
      name: `PerfDog-${id}`,
      "photoUrls": [],
      tags: [
        {
          id: id,
          name: "automation"
        }
      ],
      status: status
    };
  }
  
  export function generateOrder(petId) {
    return {
      id: Date.now()*3,
      petId: petId,
      quantity: 1,
      shipDate: new Date().toISOString(),
      status: 'placed',
      complete: true
    };
  }
  