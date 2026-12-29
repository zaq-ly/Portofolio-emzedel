// Menambahkan tombol ke website di atas navbar bawaan Studio.
// Nama target tetap, jadi klik berikutnya memuat ulang tab website yang sama.
// Sengaja tanpa rel="noopener", karena itu membuat tab baru di setiap klik.
export default function Navbar(props) {
  return (
    <>
      <div style={{ background: '#13141b', padding: '8px 16px', textAlign: 'right' }}>
        <a
          href="/"
          target="website-portofolio"
          style={{ color: '#fff', font: '500 13px system-ui, sans-serif' }}
        >
          Lihat website ↗
        </a>
      </div>
      {props.renderDefault(props)}
    </>
  );
}
