const params =
  new URLSearchParams(
    window.location.search
  );

const slug =
  params.get("tanaman");


fetch("./plants.json")

  .then(response => response.json())

  .then(data => {

    const plant =
      data.find(
        item => item.slug === slug
      );

    if (!plant) {

      document.body.innerHTML = `
        <h1 style="
          text-align:center;
          margin-top:50px;
          color:white;
        ">
          Data Tidak Ditemukan
        </h1>
      `;

      return;
    }

    document.getElementById(
      "nama_lokal"
    ).textContent =
      plant.nama_lokal;

    document.getElementById(
      "nama_ilmiah"
    ).textContent =
      plant.nama_ilmiah;

    document.getElementById(
      "ciri_ciri"
    ).textContent =
      plant.ciri_ciri;

    document.getElementById(
      "manfaat"
    ).textContent =
      plant.manfaat;

    document.getElementById(
      "klasifikasi_singkat"
    ).textContent =
      plant.klasifikasi_singkat;

    document.getElementById(
      "gambar"
    ).src =
      plant.gambar;

  })

  .catch(error => {

    console.log(error);

    document.body.innerHTML = `
      <h1 style="
        text-align:center;
        margin-top:50px;
        color:red;
      ">
        Gagal Memuat Data
      </h1>
    `;
  });