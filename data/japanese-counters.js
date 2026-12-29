// Tabel kata bantu bilangan Jepang (助数詞) untuk lampiran buku & cetak kotoba.
(function () {
  const rows = [
    {
      label: 'Barang Umum', suffix: '～つ',
      cells: [
        ['ひと', '一つ'], ['ふた', '二つ'], ['みっ', '三つ'], ['よっ', '四つ'], ['いつ', '五つ'],
        ['むっ', '六つ'], ['なな', '七つ'], ['やっ', '八つ'], ['ここの', '九つ'], ['とお', '十'],
        ['いくつ', 'いくつ']
      ]
    },
    {
      label: 'Orang', suffix: '～人 (にん)',
      cells: [
        ['ひとり', '一人', 1], ['ふたり', '二人', 1], ['さんにん', '三人'], ['よにん', '四人', 1],
        ['ごにん', '五人'], ['ろくにん', '六人'], ['なな / しちにん', '七人'], ['はちにん', '八人'],
        ['きゅうにん', '九人'], ['じゅうにん', '十人'], ['なんにん', '何人']
      ]
    },
    {
      label: 'Kendaraan & Mesin', suffix: '～台 (だい)',
      cells: [
        ['いち', '一台'], ['に', '二台'], ['さん', '三台'], ['よん', '四台'], ['ご', '五台'],
        ['ろく', '六台'], ['なな', '七台'], ['はち', '八台'], ['きゅう', '九台'], ['じゅう', '十台'],
        ['なん', '何台']
      ]
    },
    {
      label: 'Barang Tipis', suffix: '～枚 (まい)',
      cells: [
        ['いち', '一枚'], ['に', '二枚'], ['さん', '三枚'], ['よん', '四枚'], ['ご', '五枚'],
        ['ろく', '六枚'], ['なな', '七枚'], ['はち', '八枚'], ['きゅう', '九枚'], ['じゅう', '十枚'],
        ['なん', '何枚']
      ]
    },
    {
      label: 'Kali / Lantai', suffix: '～かい (回/階)',
      cells: [
        ['いっ', '一かい', 1], ['に', '二かい'], ['さんがい*', '三かい', 1], ['よん', '四かい'], ['ご', '五かい'],
        ['ろっ', '六かい', 1], ['なな', '七かい'], ['はっ', '八かい', 1], ['きゅう', '九かい'], ['じゅっ', '十かい', 1],
        ['なんがい*', '何かい', 1]
      ]
    },
    {
      label: 'Minuman dlm Gelas', suffix: '～はい (杯)',
      cells: [
        ['いっ', '一ぱい', 1], ['に', '二はい'], ['さん', '三ばい', 1], ['よん', '四はい'], ['ご', '五はい'],
        ['ろっ', '六ぱい', 1], ['なな', '七はい'], ['はっ', '八ぱい', 1], ['きゅう', '九はい'], ['じゅっ', '十ぱい', 1],
        ['なん', '何ばい', 1]
      ]
    },
    {
      label: 'Binatang Kecil', suffix: '～ひき (匹)',
      cells: [
        ['いっ', '一ぴき', 1], ['に', '二ひき'], ['さん', '三びき', 1], ['よん', '四ひき'], ['ご', '五ひき'],
        ['ろっ', '六ぴき', 1], ['なな', '七ひき'], ['はっ', '八ぴき', 1], ['きゅう', '九ひき'], ['じゅっ', '十ぴき', 1],
        ['なん', '何びき', 1]
      ]
    },
    {
      label: 'Barang Panjang', suffix: '～本 (ほん)',
      cells: [
        ['いっぽん', '一本', 1], ['にほん', '二本'], ['さんぼん', '三本', 1], ['よんほん', '四本'], ['ごほん', '五本'],
        ['ろっぽん', '六本', 1], ['ななほん', '七本'], ['はっぽん', '八本', 1], ['きゅうほん', '九本'], ['じゅっぽん', '十本', 1],
        ['なんぼん', '何本', 1]
      ]
    },
    {
      label: 'Buku & Notes', suffix: '～さつ (冊)',
      cells: [
        ['いっ', '一さつ', 1], ['に', '二さつ'], ['さん', '三さつ'], ['よん', '四さつ'], ['ご', '五さつ'],
        ['ろく', '六さつ'], ['なな', '七さつ'], ['はっ', '八さつ', 1], ['きゅう', '九さつ'], ['じゅっ', '十さつ', 1],
        ['なん', '何さつ']
      ]
    },
    {
      label: 'Sepatu & Kaos Kaki', suffix: '～そく (足)',
      cells: [
        ['いっ', '一そく', 1], ['に', '二そく'], ['さん', '三ぞく', 1], ['よん', '四そく'], ['ご', '五そく'],
        ['ろく', '六そく'], ['なな', '七そく'], ['はっ', '八そく', 1], ['きゅう', '九そく'], ['じゅっ', '十そく', 1],
        ['なんぞく*', '何そく', 1]
      ]
    }
  ];

  const esc = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));

  function render() {
    const head = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '何']
      .map((n) => `<th scope="col">${n}</th>`).join('');
    const body = rows.map((row) => {
      const cells = row.cells.map((cell) => {
        const [kana, word, irregular] = cell;
        return `<td class="jp-counter-td${irregular ? ' is-irregular' : ''}">
          <span class="jp-counter-kana">${esc(kana)}</span>
          <span class="jp-counter-word">${esc(word)}</span>
        </td>`;
      }).join('');
      return `<tr>
        <th scope="row" class="jp-counter-cat">
          <span>${esc(row.label)}</span>
          <small>${esc(row.suffix)}</small>
        </th>${cells}
      </tr>`;
    }).join('');
    return `<div class="jp-counter-scroll">
      <table class="jp-counter-table">
        <thead><tr><th scope="col" class="jp-counter-cat">Jenis</th>${head}</tr></thead>
        <tbody>${body}</tbody>
      </table>
    </div>
    <p class="jp-counter-legend">Sorotan = bunyi berubah (hatsuonbin / rendaku). * Khusus 階 (lantai): 三階 = さんがい, 何階 = なんがい.</p>`;
  }

  window.JapaneseCounters = { rows, render };
})();
