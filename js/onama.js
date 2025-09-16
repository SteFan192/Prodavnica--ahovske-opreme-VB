 document.getElementById('loadBtn').addEventListener('click', () => {
      fetch('onama.txt')
        .then(response => {
          if (!response.ok) throw new Error('Greška pri učitavanju fajla');
          return response.text();
        })
        .then(data => {
          const container = document.getElementById('extraContent');
          const p = document.createElement('p');
          p.textContent = data;
          container.appendChild(p);
          document.getElementById('loadBtn').style.display = 'none';
        })
        .catch(err => {
          console.error(err);
          alert('Došlo je do greške pri učitavanju teksta.');
        });
    });