// THIS ONLY CREATES A LOBBY THATS MODDED SO THE EQP IS HIGHER THAN NORMAL OTHER THAN BEING LIMITED
(async function() {
  const payload = {
    experienceId: "65397ce54a3a66002c7404ca",
    matchmakerOptions: { group: "", joinInLate: true }, // CHANGE THIS IF YOU WANT TO
    options: {
      allowGoogleTranslate: false,
      cosmosBlocked: false,
      hookOptions: { 
        assignmentSummitGoal: "Summit 3", // CHANGE THIS IF YOU WANT TO
        assignmentQuestionGoal: 75, // CHANGE THIS IF YOU WANT TO
        kit: "6824b7f2523ec839b9f24aa4", // CHANGE THIS IF YOU WANT TO
        checkpoints: "On", // CHANGE THIS IF YOU WANT TO
        energyPerQuestion: 999999, // CHANGE THIS IF YOU WANT TO
        gameDuration: 10 // CHANGE THIS IF YOU WANT TO
      }
    }
  };

  const res = await fetch('https://www.gimkit.com/api/matchmaker/intent/map/play/create', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload)
  });

  const intentId = await res.text();
  console.log('Intent ID:', intentId);
  window.location.href = `https://www.gimkit.com/host?id=${intentId}`;
})();
