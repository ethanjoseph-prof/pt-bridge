// Content only. Every list of translations runs English, Spanish, Vietnamese, Simplified Chinese, Arabic.
const codes=['en','es','vi','zh','ar']
const names=['English','Español','Tiếng Việt','中文','العربية']
const englishNames=['English','Spanish','Vietnamese','Chinese','Arabic']
const voices=['en-US','es-US','vi-VN','zh-CN','ar-SA']

const areas=['neck','shoulder','elbow','wrist','chest','abdomen','upperBack','lowerBack','hip','knee','ankle','other']
const paired=['shoulder','elbow','wrist','hip','knee','ankle']
const areaNames=[
 'Neck|Shoulder|Elbow|Wrist or hand|Chest|Abdomen|Upper back|Lower back|Hip|Knee|Ankle or foot|Other area',
 'Cuello|Hombro|Codo|Muñeca o mano|Pecho|Abdomen|Espalda alta|Zona lumbar|Cadera|Rodilla|Tobillo o pie|Otra zona',
 'Cổ|Vai|Khuỷu tay|Cổ tay hoặc bàn tay|Ngực|Bụng|Lưng trên|Thắt lưng|Hông|Đầu gối|Cổ chân hoặc bàn chân|Vùng khác',
 '颈部|肩部|肘部|手腕或手|胸部|腹部|上背部|下背部|髋部|膝部|脚踝或脚|其他部位',
 'الرقبة|الكتف|المرفق|الرسغ أو اليد|الصدر|البطن|أعلى الظهر|أسفل الظهر|الورك|الركبة|الكاحل أو القدم|منطقة أخرى',
]
// Dots on the 190 x 300 body figure: area, x, y, the patient's own side.
const dots={
 front:[['neck',95,58],['shoulder',63,77,'right'],['shoulder',127,77,'left'],['elbow',52,123,'right'],['elbow',138,123,'left'],['wrist',41,161,'right'],['wrist',149,161,'left'],['chest',95,88],['abdomen',95,122],['hip',76,146,'right'],['hip',114,146,'left'],['knee',79,218,'right'],['knee',111,218,'left'],['ankle',76,267,'right'],['ankle',114,267,'left']],
 back:[['neck',95,58],['shoulder',63,77,'left'],['shoulder',127,77,'right'],['elbow',52,123,'left'],['elbow',138,123,'right'],['wrist',41,161,'left'],['wrist',149,161,'right'],['upperBack',95,89],['lowerBack',95,125],['hip',76,151,'left'],['hip',114,151,'right'],['knee',79,218,'left'],['knee',111,218,'right'],['ankle',76,267,'left'],['ankle',114,267,'right']],
}

// Answers the patient can tap.
const options={
 yesNo:['Yes|Sí|Có|是|نعم','No|No|Không|否|لا','Not sure|No estoy seguro/a|Không chắc|不确定|غير متأكد'],
 side:['Right side|Lado derecho|Bên phải|右侧|الجانب الأيمن','Left side|Lado izquierdo|Bên trái|左侧|الجانب الأيسر','Both sides|Ambos lados|Hai bên|双侧|الجانبان'],
 feel:[
  'Sharp|Punzante|Đau nhói|刺痛|ألم حاد',
  'Dull ache|Dolor sordo|Đau âm ỉ|钝痛|ألم خفيف مستمر',
  'Throbbing|Pulsátil|Đau theo nhịp|跳痛|ألم نابض',
  'Stiffness|Rigidez|Cứng khớp|僵硬|تيبّس',
  'Numbness or tingling|Entumecimiento u hormigueo|Tê hoặc châm chích|麻木或刺麻|خدر أو وخز',
  'Weakness|Debilidad|Yếu|无力|ضعف',
 ],
 time:[
  'Today|Hoy|Hôm nay|今天|اليوم',
  'Within the last week|En la última semana|Trong tuần qua|过去一周|خلال الأسبوع الماضي',
  '1–4 weeks ago|Hace 1 a 4 semanas|1–4 tuần trước|1–4周前|قبل ١–٤ أسابيع',
  'Over a month ago|Hace más de un mes|Hơn một tháng trước|一个多月前|منذ أكثر من شهر',
  'After an injury or fall|Después de una lesión o caída|Sau chấn thương hoặc té ngã|受伤或跌倒后|بعد إصابة أو سقوط',
 ],
 activity:[
  'Walking|Caminar|Đi bộ|走路|المشي',
  'Stairs|Subir o bajar escaleras|Đi cầu thang|上下楼梯|الدرج',
  'Sitting|Estar sentado|Ngồi|坐着|الجلوس',
  'Standing|Estar de pie|Đứng|站立|الوقوف',
  'Lifting|Levantar objetos|Nâng đồ|提物|رفع الأشياء',
  'Reaching overhead|Levantar el brazo|Vươn tay lên cao|举手过头|رفع الذراع',
  'Sleeping|Dormir|Ngủ|睡觉|النوم',
 ],
 progress:[
  'Much better|Mucho mejor|Tốt hơn nhiều|好多了|أفضل بكثير',
  'Slightly better|Un poco mejor|Đỡ hơn một chút|稍好|أفضل قليلاً',
  'About the same|Igual|Như cũ|差不多|كما كان',
  'Worse|Peor|Tệ hơn|更差|أسوأ',
  'Not sure|No estoy seguro/a|Không chắc|不确定|غير متأكد',
 ],
 adherence:[
  'Every day|Todos los días|Mỗi ngày|每天|كل يوم',
  '3–4 times this week|3–4 veces esta semana|3–4 lần tuần này|本周3–4次|٣–٤ مرات هذا الأسبوع',
  '1–2 times|1–2 veces|1–2 lần|1–2次|مرة أو مرتين',
  'Couldn’t do them|No pude hacerlos|Không làm được|没能做|لم أستطع',
 ],
 block:[
  'Too painful|Demasiado dolor|Quá đau|太疼|مؤلم جداً',
  'Forgot|Se me olvidó|Quên|忘记了|نسيت',
  'Unsure of form|No sé cómo hacerlos|Không rõ cách tập|不确定动作|غير متأكد من الطريقة',
  'Not enough time|Falta de tiempo|Không đủ thời gian|时间不够|وقت غير كافٍ',
 ],
 feedback:[
  'Show me again next visit|Muéstremelo en la próxima visita|Xin chỉ lại lần tới|下次请再示范|أعد الشرح في الزيارة القادمة',
  'Unsure how often or how hard|No sé con qué frecuencia o intensidad|Không rõ tần suất hoặc cường độ|不确定频率或强度|لا أعرف عدد المرات أو الشدة',
  'It hurt when I tried it|Me dolió cuando lo intenté|Bị đau khi tập|尝试时疼痛|شعرت بألم عند المحاولة',
 ],
}

// The movement for each one is in figure.js.
const exercises=[
 {id:'chin-tuck',
  names:['Chin tuck','Retracción del mentón','Thu cằm','收下巴','سحب الذقن']},
 {id:'sit-stand',
  names:['Sit to stand','Sentarse y levantarse','Đứng lên ngồi xuống','坐站练习','الجلوس والوقوف']},
 {id:'knee-extension',
  names:['Seated knee extension','Extensión de rodilla sentado','Duỗi gối khi ngồi','坐姿伸膝','مد الركبة أثناء الجلوس']},
 {id:'heel-raise',
  names:['Supported heel raise','Elevación de talones con apoyo','Nhón gót có điểm tựa','扶物提踵','رفع الكعبين مع دعم']},
 {id:'ankle-pump',
  names:['Ankle pump','Flexión y extensión del tobillo','Gập duỗi cổ chân','踝泵','تحريك الكاحل']},
 {id:'heel-slide',
  names:['Heel slide','Deslizamiento del talón','Trượt gót','滑动脚跟','انزلاق الكعب']},
 {id:'bridge',
  names:['Bridge','Puente','Nâng hông','臀桥','الجسر']},
 {id:'straight-leg',
  names:['Straight-leg raise','Elevación de pierna recta','Nâng chân thẳng','直腿抬高','رفع الساق المستقيمة']},
 {id:'side-leg',
  names:['Standing side leg lift','Elevación lateral de pierna de pie','Nâng chân sang bên','站姿侧抬腿','رفع الساق جانباً']},
 {id:'leg-back',
  names:['Standing hip extension','Extensión de cadera de pie','Duỗi hông','站姿伸髋','مد الورك']},
 {id:'wall-push',
  names:['Wall push-up','Flexión contra la pared','Chống đẩy tường','墙壁俯卧撑','الضغط على الحائط']},
 {id:'biceps-curl',
  names:['Biceps curl','Flexión de codo','Gập khuỷu tay','屈肘','ثني المرفق']},
 {id:'mini-squat',
  names:['Supported mini squat','Sentadilla corta con apoyo','Ngồi xổm nhẹ','扶物半蹲','قرفصاء خفيفة']},
]

// Things the therapist says. Vietnamese, Chinese and Arabic are unreviewed drafts.
const phrases=[
 ['Welcome and language',[
  ['Hello, I’m your physical therapist.','Hola, soy su fisioterapeuta.','Xin chào, tôi là chuyên viên vật lý trị liệu của bạn.','您好，我是您的物理治疗师。','مرحباً، أنا اختصاصي العلاج الطبيعي الخاص بك.'],
  ['What language do you prefer to speak?','¿En qué idioma prefiere hablar?','Bạn muốn nói chuyện bằng ngôn ngữ nào?','您希望用哪种语言交流？','ما اللغة التي تفضل التحدث بها؟'],
  ['Would you like an interpreter?','¿Le gustaría contar con un intérprete?','Bạn có muốn có thông dịch viên không?','您需要口译员吗？','هل ترغب في الاستعانة بمترجم فوري؟'],
  ['I’ll get an interpreter so we can talk.','Voy a pedir un intérprete para que podamos hablar.','Tôi sẽ nhờ thông dịch viên để chúng ta có thể nói chuyện.','我去请一位口译员，这样我们就可以交流了。','سأطلب مترجماً فورياً حتى نتمكن من التحدث.'],
 ]],
 ['Understand symptoms',[
  ['Can you point to where it hurts?','¿Puede señalar dónde le duele?','Bạn có thể chỉ vào chỗ bị đau không?','您能指一下哪里疼吗？','هل يمكنك أن تشير إلى مكان الألم؟'],
  ['Is it on the left, the right, or both sides?','¿Es del lado izquierdo, del derecho o de ambos lados?','Đau ở bên trái, bên phải hay cả hai bên?','是左侧、右侧，还是两侧都疼？','هل الألم في الجهة اليسرى أم اليمنى أم في كلتا الجهتين؟'],
  ['When did it start?','¿Cuándo empezó?','Cơn đau bắt đầu từ khi nào?','什么时候开始的？','متى بدأ الألم؟'],
  ['What makes it worse?','¿Qué hace que empeore?','Điều gì làm cơn đau nặng hơn?','什么情况下会加重？','ما الذي يزيد الألم سوءاً؟'],
  ['How much does it hurt now?','¿Cuánto le duele ahora?','Bây giờ bạn đau mức nào?','现在有多疼？','ما شدة الألم الآن؟'],
  ['What is harder to do because of the pain?','¿Qué le cuesta más hacer por el dolor?','Vì đau, việc gì trở nên khó làm hơn?','因为疼痛，哪些事情做起来更困难？','ما الذي أصبح أصعب عليك بسبب الألم؟'],
  ['How does it feel right now?','¿Cómo se siente ahora?','Ngay bây giờ bạn cảm thấy thế nào?','您现在感觉怎么样？','كيف تشعر الآن؟'],
 ]],
 ['Since the last visit',[
  ['How are you since the last visit?','¿Cómo se siente desde la última visita?','Bạn thấy thế nào từ lần khám trước?','与上次相比感觉如何？','كيف حالك منذ الزيارة السابقة؟'],
  ['How often did you exercise?','¿Con qué frecuencia hizo los ejercicios?','Bạn tập thường xuyên thế nào?','练习频率？','كم مرة تمرنت؟'],
  ['What got in the way?','¿Qué se lo impidió?','Điều gì cản trở?','遇到的困难','ما العوائق؟'],
  ['Did any exercise hurt?','¿Algún ejercicio le dolió?','Có bài tập nào gây đau không?','有练习引起疼痛吗？','هل سبب أي تمرين ألماً؟'],
 ]],
 ['During the visit',[
  ['I’ll show you first.','Primero se lo voy a mostrar.','Tôi sẽ làm mẫu cho bạn xem trước.','我先给您示范。','سأريك الحركة أولاً.'],
  ['Move slowly, please.','Muévase despacio, por favor.','Xin hãy cử động chậm thôi.','请慢慢地动。','تحرك ببطء من فضلك.'],
  ['Tell me if this hurts.','Dígame si esto le duele.','Hãy cho tôi biết nếu bị đau.','如果这样疼，请告诉我。','أخبرني إذا كان هذا يؤلمك.'],
  ['Would you like me to stop?','¿Quiere que pare?','Bạn có muốn tôi dừng lại không?','您想让我停下来吗？','هل تريد أن أتوقف؟'],
  ['Let’s take a break.','Hagamos una pausa.','Chúng ta hãy nghỉ một lát.','我们休息一下吧。','لنأخذ استراحة.'],
 ]],
 ['Before they leave',[
  ['Would you like me to show you again?','¿Quiere que se lo muestre de nuevo?','Bạn có muốn tôi làm mẫu lại không?','需要我再示范一遍吗？','هل تريد أن أريك مرة أخرى؟'],
  ['Can you show me how you’ll do this at home?','¿Puede mostrarme cómo lo hará en casa?','Bạn có thể cho tôi xem bạn sẽ tập ở nhà như thế nào không?','您能给我看看您在家会怎么做吗？','هل يمكنك أن تريني كيف ستؤدي التمرين في المنزل؟'],
  ['What questions do you have?','¿Qué preguntas tiene?','Bạn có câu hỏi gì không?','您有什么问题吗？','ما الأسئلة التي لديك؟'],
 ]],
]

// How the patient can answer, by the English wording of the question. Anything not listed is only shown and read aloud.
// The names are lists in options, or: body (tap the figure), scale (0-10), language, words (speak or type).
const replies={
 'What language do you prefer to speak?':['language'],
 'Would you like an interpreter?':['yesNo'],
 'Can you point to where it hurts?':['body'],
 'Is it on the left, the right, or both sides?':['side'],
 'When did it start?':['time'],
 'What makes it worse?':['activity','words'],
 'How much does it hurt now?':['scale'],
 'What is harder to do because of the pain?':['activity','words'],
 'How does it feel right now?':['feel','words'],
 'How are you since the last visit?':['progress'],
 'How often did you exercise?':['adherence'],
 'What got in the way?':['block','words'],
 'Did any exercise hurt?':['yesNo'],
 'Tell me if this hurts.':['scale'],
 'Would you like me to stop?':['yesNo'],
 'Would you like me to show you again?':['yesNo'],
 'What questions do you have?':['feedback','words'],
 'Do you feel the muscle working here?':['yesNo'],
}
const oneAnswer=['yesNo','side','progress','adherence']

// Short things to say while the patient is moving. AI-written drafts, the Spanish included.
const cues=[
 ['Speed and control',[
  ['Slow down.','Más despacio.','Chậm lại.','慢一点。','أبطئ قليلاً.'],
  ['Keep it smooth. No jerking.','Hágalo con suavidad, sin tirones.','Cử động nhẹ nhàng, đừng giật mạnh.','动作要平稳，不要猛用力。','اجعل الحركة سلسة ومن دون اندفاع.'],
  ['Hold it there.','Manténgalo ahí.','Giữ nguyên ở đó.','保持住，别动。','اثبت على هذا الوضع.'],
  ['Come back slowly.','Regrese despacio.','Trở về từ từ.','慢慢回到原位。','ارجع ببطء.'],
  ['Lower it slowly.','Bájelo despacio.','Hạ xuống từ từ.','慢慢放下。','أنزله ببطء.'],
  ['Pause, then do it again.','Haga una pausa y repita.','Dừng một chút rồi làm lại.','停一下，再做一次。','توقف قليلاً ثم كرر الحركة.'],
 ]],
 ['How far to go',[
  ['Stretch a little more.','Estire un poco más.','Kéo giãn thêm một chút.','再伸展一点。','تمدد أكثر قليلاً.'],
  ['Go a little higher.','Suba un poco más.','Nâng cao hơn một chút.','再抬高一点。','ارفع أعلى قليلاً.'],
  ['Bend a little more.','Doble un poco más.','Gập thêm một chút.','再弯一点。','اثنِ أكثر قليلاً.'],
  ['Straighten it a little more.','Estírelo un poco más, hasta ponerlo recto.','Duỗi thẳng thêm một chút.','再伸直一点。','افرده أكثر قليلاً.'],
  ['Don’t go so far.','No vaya tan lejos.','Đừng đưa xa như vậy.','幅度小一点。','لا تذهب إلى هذا الحد.'],
  ['Go all the way back to the start.','Vuelva por completo a la posición inicial.','Trở về hẳn tư thế ban đầu.','完全回到起始姿势。','ارجع تماماً إلى وضع البداية.'],
  ['Only go as far as is comfortable.','Llegue solo hasta donde le resulte cómodo.','Chỉ làm đến mức bạn thấy thoải mái.','只做到您觉得舒服的程度。','تحرك فقط إلى الحد المريح لك.'],
 ]],
 ['Body position',[
  ['Keep it straight.','Manténgalo recto.','Giữ thẳng.','保持伸直。','أبقه مستقيماً.'],
  ['Keep your back straight.','Mantenga la espalda recta.','Giữ lưng thẳng.','背部保持挺直。','أبقِ ظهرك مستقيماً.'],
  ['Stay tall.','Mantenga el cuerpo erguido.','Giữ người thẳng.','身体挺直。','أبقِ جسمك منتصباً.'],
  ['Relax your shoulders.','Relaje los hombros.','Thả lỏng vai.','放松肩膀。','أرخِ كتفيك.'],
  ['Don’t lean.','No se incline.','Đừng nghiêng người.','身体不要倾斜。','لا تمل بجسمك.'],
  ['Look straight ahead.','Mire al frente.','Nhìn thẳng về phía trước.','眼睛看正前方。','انظر إلى الأمام مباشرة.'],
  ['Keep your knees in line with your toes.','Mantenga las rodillas alineadas con los dedos de los pies.','Giữ đầu gối thẳng hàng với ngón chân.','膝盖与脚尖方向保持一致。','أبقِ ركبتيك على خط أصابع قدميك.'],
  ['Keep your heels down.','Mantenga los talones apoyados.','Giữ gót chân chạm sàn.','脚跟不要抬起来。','أبقِ كعبيك على الأرض.'],
  ['Keep your elbow by your side.','Mantenga el codo pegado al cuerpo.','Giữ khuỷu tay sát thân người.','手肘贴近身体。','أبقِ مرفقك بجانب جسمك.'],
  ['Move only this part.','Mueva solo esta parte.','Chỉ cử động phần này.','只动这个部位。','حرّك هذا الجزء فقط.'],
  ['Hold on for balance.','Sujétese para mantener el equilibrio.','Vịn vào để giữ thăng bằng.','扶好，保持平衡。','تمسّك للحفاظ على توازنك.'],
 ]],
 ['Effort and breathing',[
  ['Keep breathing. Don’t hold your breath.','Siga respirando. No contenga la respiración.','Cứ thở đều. Đừng nín thở.','保持呼吸，不要憋气。','استمر في التنفس. لا تحبس نفسك.'],
  ['Tighten this muscle.','Apriete este músculo.','Siết cơ này lại.','收紧这块肌肉。','شدّ هذه العضلة.'],
  ['Push a little harder.','Empuje un poco más fuerte.','Đẩy mạnh hơn một chút.','再用力推一点。','ادفع بقوة أكبر قليلاً.'],
  ['Use less force.','Haga menos fuerza.','Dùng ít lực hơn.','少用点力。','استخدم قوة أقل.'],
  ['Do you feel the muscle working here?','¿Siente que el músculo trabaja aquí?','Bạn có cảm thấy cơ ở đây đang hoạt động không?','您感觉到这里的肌肉在用力吗？','هل تشعر بأن العضلة تعمل هنا؟'],
 ]],
 ['Guide and encourage',[
  ['Watch me, then do the same.','Míreme y luego haga lo mismo.','Xem tôi làm, rồi làm theo.','先看我做，然后跟着做。','شاهدني ثم افعل مثلي.'],
  ['That’s right, just like that.','Eso es, así mismo.','Đúng rồi, cứ như vậy.','对，就是这样。','صحيح، هكذا تماماً.'],
  ['Try that one again.','Inténtelo otra vez.','Thử lại lần nữa nhé.','再试一次。','حاول مرة أخرى.'],
  ['One more.','Una más.','Thêm một lần nữa.','再来一个。','مرة واحدة بعد.'],
  ['Now the other side.','Ahora el otro lado.','Bây giờ đổi bên.','现在换另一侧。','الآن الجهة الأخرى.'],
  ['Stop and rest.','Pare y descanse.','Dừng lại và nghỉ.','停下来，休息一下。','توقف واسترح.'],
  ['Stop if you feel sharp pain or dizziness.','Pare si siente un dolor agudo o mareo.','Dừng lại nếu bạn thấy đau nhói hoặc chóng mặt.','如果感到刺痛或头晕，请停下来。','توقف إذا شعرت بألم حاد أو دوخة.'],
 ]],
]
// The cues shown beside each exercise card, by their English wording. usualCues are added to every card.
const usualCues=['That’s right, just like that.','Stop and rest.']
const exerciseCues={
 'chin-tuck':['Slow down.','Look straight ahead.','Relax your shoulders.','Move only this part.','Use less force.','Hold it there.'],
 'sit-stand':['Slow down.','Push a little harder.','Stay tall.','Keep your knees in line with your toes.','Keep your heels down.','Come back slowly.'],
 'knee-extension':['Slow down.','Straighten it a little more.','Keep your back straight.','Don’t lean.','Hold it there.','Lower it slowly.'],
 'heel-raise':['Hold on for balance.','Go a little higher.','Stay tall.','Don’t lean.','Hold it there.','Lower it slowly.'],
 'ankle-pump':['Slow down.','Stretch a little more.','Move only this part.','Keep it straight.','Keep it smooth. No jerking.','Hold it there.'],
 'heel-slide':['Slow down.','Bend a little more.','Keep your heels down.','Only go as far as is comfortable.','Hold it there.','Come back slowly.'],
 'bridge':['Tighten this muscle.','Go a little higher.','Keep your heels down.','Keep breathing. Don’t hold your breath.','Hold it there.','Lower it slowly.'],
 'straight-leg':['Keep it straight.','Tighten this muscle.','Go a little higher.','Don’t go so far.','Hold it there.','Lower it slowly.'],
 'side-leg':['Stay tall.','Don’t lean.','Keep it straight.','Hold on for balance.','Hold it there.','Lower it slowly.'],
 'leg-back':['Stay tall.','Don’t lean.','Keep it straight.','Don’t go so far.','Tighten this muscle.','Come back slowly.'],
 'wall-push':['Slow down.','Keep your back straight.','Bend a little more.','Relax your shoulders.','Keep breathing. Don’t hold your breath.','Push a little harder.'],
 'biceps-curl':['Keep your elbow by your side.','Slow down.','Don’t lean.','Bend a little more.','Hold it there.','Lower it slowly.'],
 'mini-squat':['Keep your knees in line with your toes.','Keep your heels down.','Keep your back straight.','Don’t go so far.','Hold it there.','Come back slowly.'],
}
const topics=[...phrases,...cues]
const cuesFor=id=>[...exerciseCues[id],...usualCues].map(words=>cues.flatMap(g=>g[1]).find(line=>line[0]===words))
