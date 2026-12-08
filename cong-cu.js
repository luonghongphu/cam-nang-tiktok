/* Công cụ dùng thử cho Cẩm nang TikTok bán hàng. Không gửi dữ liệu đi đâu, mọi thứ chạy ngay trên máy. */

/* ===== 1. Mẫu tin nhắn ===== */
const MAU_TIN = [
  {nhom:"Chào khách", ten:"Chào khi khách nhắn lần đầu",
   text:"Dạ shop chào anh/chị ạ. Chúc mừng anh/chị sắp có ngày vui! Anh/chị cho shop xin ngày cưới (hoặc ăn hỏi) và số lượng bánh dự kiến để shop báo giá và tư vấn mẫu phù hợp nhất nhé."},
  {nhom:"Chào khách", ten:"Ngoài giờ trả lời",
   text:"Dạ shop cảm ơn anh/chị đã nhắn. Hiện shop đang ngoài giờ trả lời, sáng mai từ [điền giờ] shop sẽ phản hồi ngay. Anh/chị để lại ngày cưới và số lượng bánh, shop báo giá sớm nhất ạ."},
  {nhom:"Hỏi giá", ten:"Báo giá theo số lượng",
   text:"Dạ bánh hỷ bên shop có giá [điền giá] / cái, đặt từ [điền số lượng tối thiểu] cái. Đặt càng nhiều giá càng tốt hơn ạ. Anh/chị dự kiến khoảng bao nhiêu cái để shop tính chính xác giúp mình nhé?"},
  {nhom:"Hỏi giá", ten:"Khách chê đắt",
   text:"Dạ shop hiểu ạ. Bánh bên em làm mới theo từng đơn, không làm sẵn để lâu, hộp in chữ Hỷ theo tên cô dâu chú rể. Nếu anh/chị cần mức giá mềm hơn, shop gợi ý mẫu [điền tên mẫu] giá [điền giá], vẫn đẹp và đủ lễ ạ."},
  {nhom:"Hỏi mẫu", ten:"Gửi mẫu",
   text:"Dạ shop gửi anh/chị các mẫu đang được chọn nhiều nhất mùa cưới này ạ. Anh/chị thích tông đỏ truyền thống hay tông pastel nhẹ nhàng để shop lọc mẫu sát ý mình hơn?"},
  {nhom:"Giao hàng", ten:"Thời gian đặt trước và ship",
   text:"Dạ anh/chị nên đặt trước ngày cưới ít nhất [điền số ngày] ngày để shop kịp làm và giao. Shop giao toàn quốc, phí ship tuỳ khu vực, nội thành Hà Nội khoảng [điền phí] ạ."},
  {nhom:"Chuyển sang Zalo", ten:"Xin Zalo để gửi ảnh mẫu (chỉ kênh KHÔNG có Shop, tin nhắn thường)",
   text:"Dạ để gửi anh/chị đủ ảnh mẫu thật và bảng giá chi tiết, anh/chị cho shop xin số Zalo, hoặc nhắn Zalo cho shop theo số [điền số Zalo] nhé. Shop gửi ngay ạ."},
  {nhom:"Chốt đơn", ten:"Xác nhận đơn",
   text:"Dạ shop xác nhận đơn của anh/chị:\n- Mẫu: [điền mẫu]\n- Số lượng: [điền số lượng]\n- Ngày cần nhận: [điền ngày]\n- Địa chỉ: [điền địa chỉ]\nAnh/chị kiểm tra giúp shop, đúng rồi shop lên đơn luôn ạ."},
  {nhom:"Chăm sóc", ten:"Nhắc lại khách im lặng (chỉ nhắn 1 lần)",
   text:"Dạ shop nhắn lại để anh/chị không bỏ lỡ: mùa cưới đơn khá dày, nếu anh/chị đã chốt ngày thì báo shop sớm để giữ lịch làm bánh nhé. Chúc anh/chị chuẩn bị đám cưới thật suôn sẻ ạ."},
  {nhom:"Chăm sóc", ten:"Cảm ơn sau khi nhận bánh",
   text:"Dạ shop cảm ơn anh/chị đã tin tưởng. Chúc hai anh chị trăm năm hạnh phúc! Nếu tiện, anh/chị gửi shop một tấm ảnh bánh trong ngày cưới, shop rất vui được lưu lại kỷ niệm này ạ."},
  {nhom:"Tình huống khó", ten:"Khách so giá với shop khác",
   text:"Dạ shop cảm ơn anh/chị đã tham khảo kỹ ạ. Bánh bên shop làm mới theo từng đơn, hộp in tên cô dâu chú rể và giao đúng ngày cưới. Nếu anh/chị muốn tiết kiệm hơn, shop gợi ý mẫu [điền tên mẫu] giá [điền giá] ạ."},
  {nhom:"Tình huống khó", ten:"Bánh bị vỡ, móp khi giao",
   text:"Dạ shop rất xin lỗi anh/chị vì sự cố này. Anh/chị gửi giúp shop ảnh hộp bánh bị vỡ, shop sẽ [gửi bù / hoàn tiền phần bị vỡ] ngay trong hôm nay để không ảnh hưởng ngày vui của mình ạ."},
  {nhom:"Tình huống khó", ten:"Khách chê bánh",
   text:"Dạ shop cảm ơn anh/chị đã góp ý thật lòng. Anh/chị cho shop biết cụ thể chưa hài lòng ở điểm nào (vị, độ mềm, hộp) để shop báo xưởng cải thiện và hỗ trợ mình ạ."},
  {nhom:"Tình huống khó", ten:"Khách muốn huỷ đơn sát ngày",
   text:"Dạ shop rất tiếc ạ. Theo thoả thuận khi đặt, đơn huỷ sau ngày [điền ngày] thì tiền cọc dùng để bù nguyên liệu đã làm. Shop có thể giữ bánh cho anh/chị dùng vào dịp khác, anh/chị xem giúp shop nhé."},
  {nhom:"Tình huống khó", ten:"Khách đòi giao gấp",
   text:"Dạ shop kiểm tra lịch xưởng và báo lại anh/chị trong [điền số phút] phút ạ. Shop chỉ nhận khi chắc chắn giao kịp để không ảnh hưởng ngày vui của mình."},
  {nhom:"Trong TikTok Shop", ten:"Mời đặt hàng ngay trong Shop",
   text:"Dạ anh/chị đặt trực tiếp trong giỏ hàng của shop ngay tại TikTok nhé. Chọn mẫu và số lượng, phần ghi chú đơn anh/chị ghi tên cô dâu chú rể và ngày cưới, shop làm đúng theo ghi chú ạ."},
  {nhom:"Trong TikTok Shop", ten:"Gửi thêm ảnh mẫu (không ra ngoài)",
   text:"Dạ shop gửi anh/chị thêm ảnh mẫu thật ngay tại đây ạ. Anh/chị xem thêm các video trên kênh, mẫu nào thích nhắn tên mẫu để shop tư vấn số lượng phù hợp."},
  {nhom:"Trong TikTok Shop", ten:"Nhắc ghi chú đơn",
   text:"Dạ shop đã nhận đơn của anh/chị. Anh/chị kiểm tra giúp shop tên cô dâu chú rể và ngày cưới ghi trong đơn đã đúng chưa ạ, shop bắt đầu làm ngay khi anh/chị xác nhận."},
  {nhom:"Chốt đơn", ten:"Đề nghị đặt cọc",
   text:"Dạ để giữ lịch làm bánh cho ngày [điền ngày], anh/chị đặt cọc giúp shop [điền số tiền hoặc %]. Shop gửi lại xác nhận đơn ngay sau khi nhận cọc ạ."},
];
TOOLS.mautin = el => {
  const nhoms = ["Tất cả", ...new Set(MAU_TIN.map(m=>m.nhom))];
  let cur = "Tất cả";
  el.innerHTML = `<div class="chips"></div><div class="list"></div>
    <p class="small">Chỗ có <b>[điền ...]</b> là thông tin chị cần tự điền (giá, số lượng, số ngày). Cẩm nang không tự đặt giá để tránh sai.</p>`;
  const chips = el.querySelector(".chips"), list = el.querySelector(".list");
  function draw(){
    chips.innerHTML = "";
    nhoms.forEach(n=>{const c=document.createElement("button");c.className="chip"+(n===cur?" on":"");c.textContent=n;c.onclick=()=>{cur=n;draw()};chips.appendChild(c)});
    list.innerHTML = "";
    MAU_TIN.filter(m=>cur==="Tất cả"||m.nhom===cur).forEach(m=>{
      const card=document.createElement("div");card.className="card";
      card.innerHTML=`<h5>${esc(m.ten)}</h5><pre>${esc(m.text).replace(/\[điền[^\]]*\]/g,s=>"<mark>"+s+"</mark>")}</pre>`;
      card.appendChild(copyBtn(()=>m.text));list.appendChild(card);
    });
  }
  draw();
};

/* ===== 2. Máy soát chữ ===== */
const NOI = {
  video:"Caption, chữ trên video",
  bio:"Phần giới thiệu kênh (bio)",
  live:"Lời nói, chữ khi LIVE",
  dm:"Tin nhắn riêng (hộp thư thường)",
  shopchat:"Chat với người mua TikTok Shop",
  comment:"Bình luận",
};
const SO = "(không|một|mốt|hai|ba|bốn|tư|năm|lăm|sáu|bảy|tám|chín|linh|lẻ)";
const LUAT = [
  {id:"sdt", ten:"Số điện thoại", tim:t=>{
      const a=[...t.matchAll(/(?:\+?84|0)?(?:[\s.\-]?\d){8,10}/g)].map(m=>m[0].trim()).filter(s=>s.replace(/\D/g,"").length>=9);
      const b=[...t.matchAll(new RegExp("(?:"+SO+"[\\s,.-]*){6,}","gi"))].map(m=>m[0].trim());
      return a.concat(b);},
   muc:{video:"no",bio:"warn",live:"no",dm:"ok",shopchat:"no",comment:"warn"}},
  {id:"zalo", ten:"Nhắc tới Zalo (kể cả viết lách)", re:/\b(z[\s.\-_]*a[\s.\-_]*l[\s.\-_]*o|zl|za lô|dalo|da lô)\b/gi,
   muc:{video:"no",bio:"warn",live:"no",dm:"ok",shopchat:"no",comment:"warn"}},
  {id:"mxh", ten:"Kênh bán khác (Facebook, Shopee, Messenger...)", re:/\b(facebook|fb|face|messenger|mess|shopee|lazada|tiki|instagram|insta|telegram|whatsapp)\b/gi,
   muc:{video:"no",bio:"warn",live:"no",dm:"ok",shopchat:"no",comment:"warn"}},
  {id:"link", ten:"Đường link, website", re:/(https?:\/\/\S+|www\.\S+|\b[\w-]+\.(com|vn|net|me|ly|site|store)\b\S*)/gi,
   muc:{video:"no",bio:"warn",live:"no",dm:"ok",shopchat:"no",comment:"warn"}},
  {id:"qr", ten:"Mã QR", re:/\b(qr|quét mã|mã quét)\b/gi,
   muc:{video:"no",bio:"warn",live:"no",dm:"ok",shopchat:"no",comment:"warn"}},
  {id:"phongdai", ten:"Lời hứa quá đà", re:/(rẻ nhất|tốt nhất|ngon nhất|đẹp nhất|số 1|số một|duy nhất|100\s?%|cam kết|đảm bảo|tuyệt đối)/gi,
   muc:{video:"warn",bio:"warn",live:"warn",dm:"warn",shopchat:"warn",comment:"warn"}},
  {id:"suckhoe", ten:"Nói về công dụng sức khoẻ", re:/(chữa|trị bệnh|giảm cân|không gây béo|tốt cho sức khỏe|tốt cho sức khoẻ|bổ dưỡng|tăng đề kháng)/gi,
   muc:{video:"no",bio:"no",live:"no",dm:"warn",shopchat:"no",comment:"warn"}},
  {id:"moi", ten:"Mồi tương tác (xin tim, follow để nhận...)", re:/(follow chéo|tương tác chéo|thả tim để|like để|follow để|share để|chia sẻ để|tim để nhận|bình luận để nhận|cmt để nhận)/gi,
   muc:{video:"warn",bio:"warn",live:"warn",dm:"warn",shopchat:"warn",comment:"warn"}},
  {id:"ib", ten:"Rủ nhắn riêng, chuyển khoản riêng", re:/(\bib\b|inbox riêng|check inbox|kết bạn|add friend|chuyển khoản riêng|ck riêng|liên hệ riêng)/gi,
   muc:{video:"warn",bio:"warn",live:"warn",dm:"ok",shopchat:"no",comment:"warn"}},
  {id:"gap", ten:"Hối thúc (kiểm tra có đúng sự thật không)", re:/(chỉ còn \d+|sắp hết|hết hôm nay|duy nhất hôm nay|cuối cùng|giảm sốc|xả kho)/gi,
   muc:{video:"warn",bio:"warn",live:"warn",dm:"warn",shopchat:"warn",comment:"warn"}},
  {id:"qua", ten:"Xin quà LIVE", re:/(tặng quà|thả quà|bắn quà|xin quà|donate)/gi,
   muc:{video:"warn",bio:"warn",live:"warn",dm:"warn",shopchat:"warn",comment:"warn"}},
  {id:"chexau", ten:"Nói xấu shop khác", re:/(bên kia|shop khác|chỗ khác).{0,25}(dởm|kém|đểu|lừa|đồ cũ|bẩn|tệ)/gi,
   muc:{video:"warn",bio:"warn",live:"warn",dm:"warn",shopchat:"warn",comment:"warn"}},
  {id:"review", ten:"Đổi quà lấy đánh giá", re:/(đánh giá 5 sao|review 5 sao|5 sao (tặng|được|nhận)|đánh giá tốt (tặng|nhận))/gi,
   muc:{video:"warn",bio:"warn",live:"warn",dm:"warn",shopchat:"no",comment:"warn"}},
];
const LYDO = {
  sdt:{no:"Đã mở TikTok Shop thì số điện thoại, Zalo, link, mã QR trong nội dung, LIVE, chat người mua đều thuộc diện kéo khách ra ngoài và bị cấm. Với kênh thường, LIVE kêu gọi mua ngoài TikTok bị giảm hiển thị.",
       warn:"TikTok không cấm rõ ở chỗ này với kênh thường, nhưng nếu kênh có TikTok Shop thì để số điện thoại, Zalo, link ở đây là vi phạm chính sách chuyển hướng.",
       ok:"Tin nhắn riêng với tài khoản thường: chưa thấy điều cấm."},
  zalo:null, mxh:null, link:null, qr:null,
  phongdai:{warn:"Chính sách quảng cáo cấm hứa hẹn quá đà. Đăng thường thì không phạt ngay, nhưng nên nói cụ thể (làm mới theo đơn, hộp in tên) thay vì tự nhận nhất."},
  suckhoe:{no:"Bánh không phải thuốc. Nói công dụng sức khoẻ dễ bị coi là gây hiểu lầm, quảng cáo sẽ bị từ chối.",warn:"Tránh nói công dụng sức khoẻ khi chưa có giấy tờ chứng minh."},
  moi:{warn:"Nguyên tắc cộng đồng: nội dung dụ người khác thả tim, follow để tăng số không được đưa lên trang Dành cho bạn. Không bị phạt nhưng mất lượt xem."},
  ib:{warn:"Rủ khách nhắn riêng hay chuyển khoản riêng ở nơi công khai là dấu hiệu kéo khách ra ngoài. Kênh có Shop thì bị cấm trong chat người mua.",no:"Chat TikTok Shop cấm kéo khách giao dịch bên ngoài.",ok:"Trong tin nhắn riêng thường: chưa thấy điều cấm."},
  gap:{warn:"Luật bảo vệ người tiêu dùng và chính sách TikTok cấm thông tin sai sự thật. Chỉ nói khi đúng là sắp hết."},
  qua:{warn:"Nội dung dụ người xem tặng quà không được đề xuất; xin quà để đổi khuyến mãi dễ bị coi là thao túng."},
  chexau:{warn:"Nói xấu đối thủ dễ bị báo cáo, và luật quảng cáo cấm so sánh hạ thấp sản phẩm khác."},
  review:{no:"Chính sách chat TikTok Shop cấm xin đánh giá tốt hoặc tặng quà đổi đánh giá.",warn:"Nếu có TikTok Shop thì việc này bị cấm, kênh thường cũng không nên."},
};
["zalo","mxh","link","qr"].forEach(k=>LYDO[k]=LYDO.sdt);
TOOLS.soatchu = el => {
  el.innerHTML = `<div class="row">
      <div><label>Chữ này sẽ nằm ở đâu?</label><select class="noi">${Object.entries(NOI).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select></div>
      <div><label>Kênh đã mở TikTok Shop?</label><select class="shop"><option value="1">Có hoặc chưa chắc (soát chặt)</option><option value="0">Chắc chắn chưa có Shop</option></select></div>
    </div>
    <label>Dán caption, tin nhắn hoặc lời định nói khi LIVE</label>
    <textarea class="txt" placeholder="Ví dụ: Bánh hỷ rẻ nhất Hà Nội, nhắn zalo 0377 964 681 để được giá tốt, thả tim để nhận quà nha"></textarea>
    <div style="margin-top:10px"><button class="btn primary go">Soát chữ</button></div>
    <div class="out"></div>
    <p class="small">Đây là bộ soát tham khảo dựa trên chính sách đã ghi trong cẩm nang, không phải bộ lọc thật của TikTok. Không báo lỗi không có nghĩa là chắc chắn an toàn.</p>`;
  const out=el.querySelector(".out");
  el.querySelector(".go").onclick=()=>{
    const t=el.querySelector(".txt").value, noi=el.querySelector(".noi").value, shop=el.querySelector(".shop").value==="1";
    if(!t.trim()){out.innerHTML='<div class="hit warn">Chưa có chữ nào để soát.</div>';return}
    let html="", dem=0;
    LUAT.forEach(l=>{
      const found=l.tim?l.tim(t):(t.match(l.re)||[]);
      if(!found.length)return;
      let muc=l.muc[noi];
      if(!shop && ["sdt","zalo","mxh","link","qr"].includes(l.id)){
        if(noi==="video"||noi==="bio"||noi==="comment") muc="warn";
        if(noi==="live") muc="warn";
        if(noi==="shopchat") muc="no";
      }
      const ly=(LYDO[l.id]&&(LYDO[l.id][muc]||LYDO[l.id].warn))||"";
      const nhan=muc==="no"?'<span class="tag t-no">CẤM</span>':muc==="warn"?'<span class="tag t-warn">CẨN THẬN</span>':'<span class="tag t-ok">ĐƯỢC</span>';
      if(muc!=="ok")dem++;
      html+=`<div class="hit ${muc==="no"?"":muc==="warn"?"warn":"ok"}">${nhan}<b>${l.ten}</b>: "${esc([...new Set(found)].join('", "'))}"<br><span class="small">${ly}</span></div>`;
    });
    out.innerHTML = html || '<div class="hit ok"><span class="tag t-ok">ĐƯỢC</span>Không thấy chữ nào nằm trong danh sách dễ bị phạt.</div>';
    if(dem) out.innerHTML += `<p class="small">Gợi ý thay thế: thay số và tên Zalo bằng câu "Anh/chị nhắn tin cho shop để được tư vấn". Số Zalo chỉ gửi trong tin nhắn riêng (không gửi trong chat TikTok Shop).</p>`;
  };
};

/* ===== 3. Caption và hashtag ===== */
const LOAI_VIDEO = {
  khoemau:{ten:"Khoe mẫu bánh", cap:[
    "Mẫu {mau} vừa ra lò cho mùa cưới năm nay. {noibat}. Cô dâu nào đang tìm bánh hỷ thì lưu lại nhé!",
    "Đỏ thắm, tròn đầy, đúng chất ngày vui. Mẫu {mau}: {noibat}. Bạn chọn tông đỏ hay pastel?",
    "Đám cưới {khuvuc} đang chuộng mẫu này: {mau}. {noibat}. Nhắn shop để xem thêm mẫu thật nhé."],
    tag:["banhhy","quacuoi","damcuoi"]},
  quytrinh:{ten:"Quá trình làm bánh", cap:[
    "Một mẻ bánh hỷ được làm như thế nào? Từ nhào bột tới đóng hộp in chữ Hỷ, tất cả làm mới theo từng đơn. {noibat}.",
    "Xem hết video để thấy vì sao mẫu {mau} được đặt nhiều nhất tuần này. {noibat}.",
    "Sáng sớm ở xưởng bánh hỷ: thơm mùi bánh mới. {noibat}. Bạn muốn xem công đoạn nào kỹ hơn?"],
    tag:["banhhy","lambanh","damcuoi"]},
  khach:{ten:"Khách nhận bánh, cảm nhận", cap:[
    "Cảm ơn cô dâu chú rể đã chọn mẫu {mau} cho ngày trọng đại. Chúc hai bạn trăm năm hạnh phúc!",
    "Bánh tới tay khách {khuvuc} đúng ngày, hộp nguyên vẹn. {noibat}.",
    "Khoảnh khắc nhỏ trong ngày cưới: hộp bánh hỷ mẫu {mau} trao tận tay khách mời."],
    tag:["banhhy","quacuoi","cuoihoi"]},
  gia:{ten:"Combo, giá theo số lượng", cap:[
    "Đặt bánh hỷ cho đám cưới cần bao nhiêu cái là đủ? Shop tính giúp bạn theo số mâm. Mẫu {mau}: {noibat}.",
    "Combo mùa cưới cho mẫu {mau}. {noibat}. Nhắn shop số lượng để nhận báo giá chính xác.",
    "Ngân sách vừa phải vẫn có bánh hỷ đẹp: mẫu {mau}. {noibat}."],
    tag:["banhhy","quacuoi","damcuoi"]},
  meo:{ten:"Mẹo chuẩn bị đám cưới", cap:[
    "3 điều cô dâu hay quên khi đặt quà cưới. Số 2 nhiều người tiếc nhất! {noibat}.",
    "Nên đặt bánh hỷ trước ngày cưới bao lâu? Lưu lại để khỏi cuống nhé.",
    "Chọn bánh hỷ theo màu chủ đạo của đám cưới: gợi ý cho cô dâu {khuvuc}."],
    tag:["damcuoi","codau","cuoihoi"]},
};
const TAG_THEM = {chung:["banhchuhy","anhoi","quacuoihoi"], noi:k=>k?["damcuoi"+k.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/[^a-z0-9]/g,"")]:[]};
TOOLS.caption = el => {
  el.innerHTML = `<div class="row">
      <div><label>Loại video</label><select class="loai">${Object.entries(LOAI_VIDEO).map(([k,v])=>`<option value="${k}">${v.ten}</option>`).join("")}</select></div>
      <div><label>Tên mẫu bánh</label><input class="mau" value="Song Hỷ đỏ"></div>
    </div>
    <div class="row">
      <div><label>Điểm nổi bật (1 câu ngắn)</label><input class="noibat" value="Hộp in tên cô dâu chú rể"></div>
      <div><label>Khu vực</label><input class="kv" value="Hà Nội"></div>
    </div>
    <div style="margin-top:10px"><button class="btn primary go">Tạo caption</button></div><div class="out"></div>`;
  const out=el.querySelector(".out");
  const run=()=>{
    const L=LOAI_VIDEO[el.querySelector(".loai").value], mau=el.querySelector(".mau").value.trim()||"mới",
      nb=el.querySelector(".noibat").value.trim().replace(/\.$/,"")||"Làm mới theo từng đơn", kv=el.querySelector(".kv").value.trim();
    const tags=[...L.tag, TAG_THEM.chung[0], ...TAG_THEM.noi(kv)].slice(0,5).map(t=>"#"+t).join(" ");
    out.innerHTML="";
    L.cap.forEach((c,i)=>{
      const text=c.replace(/\{mau\}/g,mau).replace(/\{noibat\}/g,nb).replace(/\{khuvuc\}/g,kv||"").replace(/\s+\./g,".").replace(/\s{2,}/g," ")+"\n\n"+tags;
      const card=document.createElement("div");card.className="card";
      card.innerHTML=`<h5>Phương án ${i+1}</h5><pre>${esc(text)}</pre>`;card.appendChild(copyBtn(()=>text));out.appendChild(card);
    });
    out.insertAdjacentHTML("beforeend",`<p class="small">Hashtag: 3 thẻ đúng chủ đề + 1 thẻ ngách + 1 thẻ khu vực. TikTok khuyên dùng 2 đến 3 thẻ liên quan; thêm nhiều thẻ không làm video đi xa hơn. Không cần #fyp. Caption không ghi số điện thoại hay Zalo.</p>`);
  };
  el.querySelector(".go").onclick=run;run();
};

/* ===== 4. Bot trả lời tự động ===== */
const BOT_MAC = {
  chao:"Shop Bánh Hỷ chào anh/chị! Chúc mừng ngày vui sắp tới. Anh/chị cho shop xin ngày cưới và số lượng bánh dự kiến, shop báo giá ngay trong giờ làm việc ạ.",
  hoi:[
    {q:"Giá bánh hỷ bao nhiêu?", a:"Giá từ [điền giá]/cái, đặt từ [điền số lượng] cái. Anh/chị nhắn số lượng để shop tính chính xác ạ."},
    {q:"Cần đặt trước bao lâu?", a:"Anh/chị nên đặt trước ít nhất [điền số ngày] ngày để kịp làm và giao ạ."},
    {q:"Shop có giao tỉnh không?", a:"Shop giao toàn quốc, phí ship tuỳ khu vực. Anh/chị gửi địa chỉ để shop báo phí ạ."},
  ],
  tukhoa:[
    {k:"giá", a:"Dạ bánh hỷ giá từ [điền giá]/cái, đặt từ [điền số lượng] cái. Anh/chị cho shop xin số lượng và ngày cưới để báo giá chính xác ạ."},
    {k:"mẫu", a:"Dạ shop có nhiều mẫu tông đỏ truyền thống và pastel. Anh/chị xem video mới nhất trên kênh, thích mẫu nào nhắn tên mẫu để shop tư vấn ạ."},
    {k:"ship", a:"Dạ shop giao toàn quốc. Anh/chị gửi địa chỉ nhận và ngày cần bánh để shop báo phí và thời gian giao ạ."},
    {k:"zalo", a:"Dạ anh/chị nhắn Zalo cho shop theo số [điền số Zalo] để nhận ảnh mẫu thật và bảng giá chi tiết ạ."},
  ],
};
TOOLS.bot = el => {
  const B=JSON.parse(JSON.stringify(BOT_MAC));
  el.innerHTML = `
    <label>Tin chào (tối đa 250 ký tự) <span class="small cnt-chao"></span></label>
    <textarea class="chao" maxlength="250" style="min-height:80px"></textarea>
    <label>Câu hỏi gợi ý (tối đa 3 câu; câu hỏi 80 ký tự, trả lời 200 ký tự)</label><div class="hoi"></div>
    <label>Trả lời theo từ khoá (tối đa 4 từ khoá; từ khoá 40 ký tự, trả lời 500 ký tự)</label><div class="tk"></div>
    <div style="margin:12px 0 6px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn copyall">Sao chép toàn bộ kịch bản</button></div>
    <label>Thử đóng vai khách nhắn tin</label>
    <div class="chat"></div>
    <div class="row" style="margin-top:8px"><input class="say" placeholder="Gõ thử: giá, mẫu, ship, zalo... rồi bấm Gửi" style="flex:3 1 240px"><button class="btn primary send" style="flex:0 0 auto">Gửi</button><button class="btn reset" style="flex:0 0 auto">Làm lại</button></div>
    <p class="small">Mô phỏng này coi tin của khách là khớp nếu có chứa từ khoá. TikTok ghi là "khớp chính xác từ khoá" nên khi chạy thật hãy thử lại vài cách gõ (có dấu, không dấu, viết hoa) sau khi kịch bản được duyệt.</p>`;
  const chao=el.querySelector(".chao"); chao.value=B.chao;
  const cnt=()=>el.querySelector(".cnt-chao").textContent="("+chao.value.length+"/250)"; chao.oninput=()=>{B.chao=chao.value;cnt()};cnt();
  const hoiEl=el.querySelector(".hoi"), tkEl=el.querySelector(".tk");
  B.hoi.forEach((h,i)=>{const d=document.createElement("div");d.className="card";
    d.innerHTML=`<div class="row"><input maxlength="80" value="${esc(h.q)}"><input maxlength="200" value="${esc(h.a)}" style="flex:2 1 260px"></div>`;
    const [q,a]=d.querySelectorAll("input");q.oninput=()=>h.q=q.value;a.oninput=()=>h.a=a.value;hoiEl.appendChild(d)});
  B.tukhoa.forEach(t=>{const d=document.createElement("div");d.className="card";
    d.innerHTML=`<div class="row"><input maxlength="40" value="${esc(t.k)}" style="flex:0 1 140px"><textarea maxlength="500" style="min-height:60px;flex:3 1 260px">${esc(t.a)}</textarea></div>`;
    const k=d.querySelector("input"),a=d.querySelector("textarea");k.oninput=()=>t.k=k.value;a.oninput=()=>t.a=a.value;tkEl.appendChild(d)});
  el.querySelector(".copyall").appendChild(document.createTextNode(""));
  el.querySelector(".copyall").onclick=async e=>{
    const txt="TIN CHÀO:\n"+B.chao+"\n\nCÂU HỎI GỢI Ý:\n"+B.hoi.map((h,i)=>(i+1)+". "+h.q+"\n   "+h.a).join("\n")+"\n\nTỪ KHOÁ:\n"+B.tukhoa.map(t=>"- "+t.k+": "+t.a).join("\n");
    try{await navigator.clipboard.writeText(txt)}catch(_){}
    e.target.textContent="Đã chép";setTimeout(()=>e.target.textContent="Sao chép toàn bộ kịch bản",1500)};
  const chat=el.querySelector(".chat"), say=el.querySelector(".say");
  const add=(c,t)=>{const m=document.createElement("div");m.className="msg "+c;m.textContent=t;chat.appendChild(m);chat.scrollTop=chat.scrollHeight};
  let first=true;
  const reset=()=>{chat.innerHTML="";first=true;add("note","Khách mở hộp thư lần đầu");
    add("note","Câu hỏi gợi ý hiện ra để khách bấm:");B.hoi.forEach(h=>{const b=document.createElement("button");b.className="chip";b.style.alignSelf="flex-start";b.textContent=h.q;
      b.onclick=()=>{add("me",h.q);add("bot",h.a)};chat.appendChild(b)})};
  const norm=s=>s.toLowerCase();
  const send=()=>{const v=say.value.trim();if(!v)return;add("me",v);say.value="";
    if(first){add("bot",B.chao);first=false}
    const hit=B.tukhoa.find(t=>t.k.trim()&&norm(v).includes(norm(t.k.trim())));
    if(hit)add("bot",hit.a);else add("note","Không khớp từ khoá nào. Tin này chờ người trả lời.")};
  el.querySelector(".send").onclick=send; say.onkeydown=e=>{if(e.key==="Enter")send()};
  el.querySelector(".reset").onclick=reset; reset();
};

/* ===== 5. Máy tính chi phí quảng cáo ===== */
TOOLS.chiphi = el => {
  const f=(c,l,v)=>`<div><label>${l}</label><input class="${c}" type="number" min="0" value="${v}"></div>`;
  el.innerHTML=`<div class="row">${f("ns","Tiền quảng cáo đã chi (đồng)",300000)}${f("tn","Số tin nhắn nhận được",30)}</div>
    <div class="row">${f("don","Số đơn chốt được",4)}${f("cai","Số bánh trung bình mỗi đơn",200)}</div>
    <div class="row">${f("lai","Tiền lãi mỗi cái bánh (đồng)",1500)}<div></div></div>
    <div class="out"></div><p class="small">Nhập số thật sau 3 đến 5 ngày chạy. Lãi mỗi cái là phần còn lại sau khi trừ nguyên liệu, hộp, công, ship.</p>`;
  const out=el.querySelector(".out"), v=c=>+el.querySelector("."+c).value||0, vnd=n=>Math.round(n).toLocaleString("vi-VN")+" đ";
  const run=()=>{const ns=v("ns"),tn=v("tn"),don=v("don"),cai=v("cai"),lai=v("lai");
    const laiDon=cai*lai, conLai=don*laiDon-ns;
    let h=`<div class="card"><b>Chi phí cho 1 tin nhắn:</b> ${tn?vnd(ns/tn):"chưa có"}<br><b>Tỉ lệ chốt:</b> ${tn?Math.round(don/tn*100)+"%":"chưa có"} (cứ 100 tin chốt được bao nhiêu đơn)<br><b>Chi phí cho 1 đơn:</b> ${don?vnd(ns/don):"chưa có"}<br><b>Lãi mỗi đơn (chưa trừ quảng cáo):</b> ${vnd(laiDon)}<br><b>Còn lại sau khi trừ quảng cáo:</b> ${vnd(conLai)}</div>`;
    if(don&&ns/don>laiDon) h+='<div class="hit">Đang lỗ: chi phí mỗi đơn cao hơn lãi mỗi đơn. Thử đổi video, thu hẹp khu vực, hoặc trả lời tin nhanh hơn để tăng tỉ lệ chốt.</div>';
    else if(don) h+='<div class="hit ok">Đang có lãi. Có thể tăng ngân sách từ từ, mỗi lần khoảng 20 đến 30%, và theo dõi chi phí mỗi đơn.</div>';
    if(tn&&don/tn<0.1) h+='<div class="hit warn">Tỉ lệ chốt dưới 10%: vấn đề thường nằm ở khâu trả lời tin (chậm, chưa báo giá rõ), không phải ở quảng cáo.</div>';
    out.innerHTML=h};
  el.querySelectorAll("input").forEach(i=>i.oninput=run);run();
};
