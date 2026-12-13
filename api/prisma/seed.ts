import { PrismaClient } from '@prisma/client'
import * as bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const studentPassword = process.env.DEMO_STUDENT_PASSWORD
  const educatorPassword = process.env.DEMO_EDUCATOR_PASSWORD

  if (!studentPassword || !educatorPassword) {
    throw new Error('Set DEMO_STUDENT_PASSWORD and DEMO_EDUCATOR_PASSWORD before seeding.')
  }

  await prisma.user.upsert({
    where: { email: 'student@straitlearn.local' },
    update: { passwordHash: await bcrypt.hash(studentPassword, 12) },
    create: {
      name: 'StraitLearn Student',
      email: 'student@straitlearn.local',
      passwordHash: await bcrypt.hash(studentPassword, 12),
      role: 'STUDENT',
      preferredLanguage: 'EN',
    },
  })
  await prisma.user.upsert({
    where: { email: 'educator@straitlearn.local' },
    update: { passwordHash: await bcrypt.hash(educatorPassword, 12) },
    create: {
      name: 'StraitLearn Educator',
      email: 'educator@straitlearn.local',
      passwordHash: await bcrypt.hash(educatorPassword, 12),
      role: 'EDUCATOR',
      preferredLanguage: 'EN',
    },
  })

  const courseSeeds = [
    {
      title: 'Everyday Market Math',
      subject: 'Numeracy',
      gradeLevel: 'Primary 1-3',
      description: 'Use simple counting and fair sharing through market stories.',
      translations: {
        ig: { title: 'Mgbako Ahia kwa Ubochi', description: 'Guta ma kee ihe n’usoro site na akuko ahia.' },
        ha: { title: 'Lissafin Kasuwa na Kullum', description: 'Yi kirga kuma raba abin da kuke da shi da sauki.' },
        yo: { title: 'Iṣiro Ni Ọja Ojoojumo', description: 'Ka ki o si pin nkan deede nipa itan oko.' },
        sw: { title: 'Hisabati ya Soko Kila Siku', description: 'Hesabu na ugawanye kwa usawa kupitia hadithi za sokoni.' },
      },
      lessons: [
        {
          orderIndex: 1,
          title: 'Share Mangoes Fairly',
          storyScenario: 'Ayo brings 12 mangoes home and wants to share them equally with 3 friends.',
          explanationBody: 'Count all the mangoes. Make 3 equal piles. Put 4 mangoes in each pile.',
          everydayExample: '12 mangoes shared by 3 friends means 4 mangoes for each friend.',
          estimatedMinutes: 5,
          translations: {
            ig: { title: 'Kekọ Mangọ N’usoro', storyScenario: 'Ayo wetara mangọ iri na abụọ ma chọọ ịkekọha ha n’etiti ndị enyi atọ.', explanationBody: 'Guta mangọ niile. Kekọ ha n’òtù atọ. Tinye mangọ anọ n’òtù nke ọ bụla.', everydayExample: 'Ọ bụrụ mangọ iri na abụọ maka enyi atọ, onye ọ bụla ga-enweta mangọ anọ.' },
            ha: { title: 'Raba Mangwaro da Daidai', storyScenario: 'Ayo ya dawo gida da mangwaro 12 kuma yana son raba su ga abokai 3.', explanationBody: 'Kiɗa duk mangwaron. Raba su gida 3 masu daidai. A sa mangwaro 4 a kowane gida.', everydayExample: 'Mangwaro 12 ga abokai 3 na nufin kowanne zai samu mangwaro 4.' },
            yo: { title: 'Pin Mangoro Dede', storyScenario: 'Ayo mu mangoro 12 wa sile o si fe pin fun awon ore meta.', explanationBody: 'Ka gbogbo mangoro. Se ibi meta kan tan. Fi mangoro merin sinu ibi kookan.', everydayExample: 'Mangoro 12 fun ore meta tumo si mangoro merin fun kookan.' },
            sw: { title: 'Gawa Maembe kwa Usawa', storyScenario: 'Ayo analeta maembe 12 nyumbani na anataka kuyagawa kwa marafiki 3 kwa usawa.', explanationBody: 'Hesabu maembe yote. Tengeneza vikundi 3 sawa. Weka maembe 4 katika kila kikundi.', everydayExample: 'Maembe 12 kwa marafiki 3 yanamaanisha kila rafiki anapata maembe 4.' },
          },
          questions: [{
            prompt: 'Ayo has 12 mangoes for 3 friends. How many should each friend get?',
            options: ['2 mangoes', '3 mangoes', '4 mangoes', '6 mangoes'],
            correctOptionIndex: 2,
            remedialHint: 'Make 3 piles. Share the mangoes one by one until all 12 are finished.',
            translations: {
              ig: { prompt: 'Ayo nwere mangọ 12 maka ndị enyi 3. Ole ka onye ọ bụla ga-enweta?', options: ['Mangọ 2', 'Mangọ 3', 'Mangọ 4', 'Mangọ 6'], remedialHint: 'Mee òkè atọ. Kekọ mangọ otu mgbe na otu mgbe ruo mgbe mangọ iri na abụọ gwụchara.' },
              ha: { prompt: 'Ayo yana da mangwaro 12 ga abokai 3. Kowanne ya kamata ya samu nawa?', options: ['Mangwaro 2', 'Mangwaro 3', 'Mangwaro 4', 'Mangwaro 6'], remedialHint: 'Ka yi kundin 3. Raba mangwaro daya bayan daya har mangwaro 12 su kare.' },
              yo: { prompt: 'Ayo ni mangoro 12 fun ore meta. Elo ni kookan yoo gba?', options: ['Mangoro 2', 'Mangoro 3', 'Mangoro 4', 'Mangoro 6'], remedialHint: 'Se ibi meta. Pin mangoro kookan si kookan titi gbogbo mangoro 12 fi tan.' },
              sw: { prompt: 'Ayo ana maembe 12 kwa marafiki 3. Kila rafiki anapaswa kupata ngapi?', options: ['Maembe 2', 'Maembe 3', 'Maembe 4', 'Maembe 6'], remedialHint: 'Tengeneza vikundi 3. Gawa maembe moja baada ya jingine hadi maembe yote 12 yakamilike.' },
            },
          }],
        },
      ],
    },
    {
      title: 'Reading and Stories',
      subject: 'Literacy',
      gradeLevel: 'Primary 1-3',
      description: 'Learn new words and follow kind stories from everyday life.',
      translations: {
        ig: { title: 'Ogugu na Akuko', description: 'Muta okwu ohuru ma so akuko oma n’udọ ndu kwa ubochi.' },
        ha: { title: 'Karatu da Labarai', description: 'Koyi sabbin kalmomi kuma bi labarai masu kyau.' },
        yo: { title: 'Kika ati Itan', description: 'Ko awon oro titun ki o si tele awon itan rere.' },
        sw: { title: 'Usomaji na Hadithi', description: 'Jifunze maneno mapya na ufuate hadithi nzuri.' },
      },
      lessons: [{
        orderIndex: 1,
        title: 'Mira Helps Her Neighbour',
        storyScenario: 'Mira sees a neighbour carry a heavy basket and asks, "Can I help?"',
        explanationBody: 'A kind act starts with noticing someone needs help. Mira listens, offers help, and waits for an answer.',
        everydayExample: 'On the way to school, offer to carry a light item for someone who may need help.',
        estimatedMinutes: 5,
        translations: {
          ig: { title: 'Mira Nyere Onye Agbataobi Aka', storyScenario: 'Mira huru onye agbataobi na-ebu akpa arọ ma jụọ: "Enwere m ike inyere gị aka?"', explanationBody: 'Omume di mma na-amalite site n’ichọta onye chọrọ enyemaka. Mira na-ege ntị ma nye aka.', everydayExample: 'N’okporo ụzọ ụlọ akwụkwọ, nye aka ibu ihe di mfe maka onye chọrọ enyemaka.' },
          ha: { title: 'Mira ta Taimaki Makociya', storyScenario: 'Mira ta ga makociya tana dauke da babban kwando ta tambaya: "Za ki bari in taimaka?"', explanationBody: 'Alheri yana farawa da lura cewa wani na bukatar taimako. Mira ta saurara ta bayar da taimako.', everydayExample: 'A hanyar makaranta, bayar da taimako wajen daukar abu mai sauki.' },
          yo: { title: 'Mira Ran Aladugbo Lowo', storyScenario: 'Mira ri aladugbo kan ti o n gbe agbo wuwo, o si beere: "Se mo le ran o lowo?"', explanationBody: 'Iwa rere bere nipa titoju eni ti o nilo iranlowo. Mira gbo o si funni ni iranlowo.', everydayExample: 'Ni ona ile-iwe, ran eni kan lowo lati gbe nkan ti o ni eru.' },
          sw: { title: 'Mira Anamsaidia Jirani', storyScenario: 'Mira anaona jirani akibeba kikapu kizito na anauliza: "Ninaweza kusaidia?"', explanationBody: 'Utenda mema huanza kwa kutambua mtu anahitaji msaada. Mira anasikiliza na kusaidia.', everydayExample: 'Njiani kuelekea shuleni, toa msaada wa kubeba kitu kizito kidogo.' },
        },
        questions: [{
          prompt: 'What is Mira’s kind action?',
          options: ['She ignores the basket', 'She asks to help', 'She runs away'],
          correctOptionIndex: 1,
          remedialHint: 'Mira notices the basket is heavy and asks before helping.',
          translations: {
            ig: { prompt: 'Kedu ihe oma Mira mere?', options: ['Ọ lepụrụ akpa anya', 'Ọ jụrụ ma o nwee ike inyere aka', 'Ọ gbapụrụ'], remedialHint: 'Mira hụrụ akpa arọ ma jụọ tupu enyemaka.' },
            ha: { prompt: 'Mene ne kyakkyawan abin da Mira ta yi?', options: ['Ta ki kallon kwandon', 'Ta tambayi idan za ta taimaka', 'Ta gudu'], remedialHint: 'Mira ta ga kwandon ya yi nauyi kuma ta tambayi kafin taimako.' },
            yo: { prompt: 'Kini iwa rere Mira?', options: ['Ko te agbo mo', 'O beere lati ran lowo', 'O sare kuro'], remedialHint: 'Mira ri pe agbo wuwo, o si beere ki o to ran lowo.' },
            sw: { prompt: 'Kitendo cha fadhili cha Mira ni kipi?', options: ['Hakuangalia kikapu', 'Aliuliza kusaidia', 'Alikimbia'], remedialHint: 'Mira aliona kikapu ni kizito na aliuliza kabla ya kusaidia.' },
          },
        }],
      }],
    },
    {
      title: 'Safe Phone and Digital Skills',
      subject: 'Digital Safety',
      gradeLevel: 'Primary 4-6',
      description: 'Use a shared family phone safely and protect private information.',
      translations: {
        ig: { title: 'Ekwentị Na Nchekwa N’ịntanetị', description: 'Jiri ekwentị ezinụlọ n’usoro ma chebe ozi nzuzo.' },
        ha: { title: 'Wayar Hannu da Kayan Dijital Lafiya', description: 'Yi amfani da wayar iyali lafiya kuma ka kare bayanan sirri.' },
        yo: { title: 'Aabo Foonu ati Imọye Oni-nọmba', description: 'Lo foonu idile lailewu ki o si daabo bo alaye asiri.' },
        sw: { title: 'Simu Salama na Ujuzi wa Dijitali', description: 'Tumia simu ya familia kwa usalama na linda taarifa binafsi.' },
      },
      lessons: [{
        orderIndex: 1,
        title: 'Keep Family Phone Information Private',
        storyScenario: 'While using a shared family phone, Chinedu is asked for his family’s phone password.',
        explanationBody: 'Passwords are private. Ask a trusted adult before sharing a password or phone information.',
        everydayExample: 'Never type a password into a message or give it to a stranger.',
        estimatedMinutes: 6,
        translations: {
          ig: { title: 'Chebe Ozi Ekwentị Ezinụlọ', storyScenario: 'Mgbe Chinedu na-eji ekwentị ezinụlọ, mmadụ jụrụ paswọọdụ ekwentị ezinụlọ ha.', explanationBody: 'Paswọọdụ abụghị maka mmadụ niile. Jụọ onye okenye a tụkwasịrị obi tupu ịkọwa paswọọdụ.', everydayExample: 'Edokwula paswọọdụ n’ozu ma ọ bụ nye onye amaghi ya.' },
          ha: { title: 'Kiyaye Sirrin Wayar Iyali', storyScenario: 'Yayin amfani da wayar iyali, an tambayi Chinedu kalmar sirrin wayar iyali.', explanationBody: 'Kalmar sirri ba ta zama ta kowa ba. Tambayi babba amintacce kafin bayar da ita.', everydayExample: 'Kar ka rubuta kalmar sirri a sako ko ka ba baki.' },
          yo: { title: 'Tọju Alaye Foonu Idile Ni Ikoko', storyScenario: 'Nigbati Chinedu n lo foonu idile, won beere oruko aṣina.', explanationBody: 'Aṣina je ikoko. Beere lowo agba ti o gbekele ki o to pin aṣina tabi alaye foonu.', everydayExample: 'Ma se fi aṣina sinu ifiranse tabi fun alakokun.' },
          sw: { title: 'Linda Siri ya Simu ya Familia', storyScenario: 'Chinedu akitumia simu ya familia, mtu anauliza nenosiri lake.', explanationBody: 'Nywila ni ya siri. Muulize mtu mzima unayemwamini kabla ya kushiriki nenosiri.', everydayExample: 'Usiandike nenosiri kwenye ujumbe wala umpe mtu usiyemjua.' },
        },
        questions: [{
          prompt: 'What should Chinedu do with the phone password question?',
          options: ['Share it quickly', 'Ask a trusted adult', 'Post it online'],
          correctOptionIndex: 1,
          remedialHint: 'A password is private. A trusted adult can help decide who should receive it.',
          translations: {
            ig: { prompt: 'Gịnị ka Chinedu ga-eme maka ajụjụ paswọọdụ?', options: ['Kọwa ya ngwa ngwa', 'Jụọ onye okenye a tụkwasịrị obi', 'Tinye ya n’ịntanetị'], remedialHint: 'Paswọọdụ bu ihe nzuzo. Onye okenye nwere ntụkwasị obi ga-enyere aka.' },
            ha: { prompt: 'Me ya kamata Chinedu ya yi game da tambayar kalmar sirri?', options: ['Ya bayar da ita yanzu', 'Ya tambayi babba amintacce', 'Ya sanya ta a intanet'], remedialHint: 'Kalmar sirri na asirce. Babban da ka amince zai taimaka.' },
            yo: { prompt: 'Kini Chinedu ye ko se nipa ibeere aṣina foonu?', options: ['Pin ni kiakia', 'Beere lowo agba ti o gbekele', 'Fi sori intanẹẹti'], remedialHint: 'Aṣina je ikoko. Agba ti o gbekele le ran o lowo.' },
            sw: { prompt: 'Chinedu anapaswa kufanya nini kuhusu nenosiri?', options: ['Kulishiriki haraka', 'Kuuliza mtu mzima anayeaminika', 'Kulichapisha mtandaoni'], remedialHint: 'Nenosiri ni la siri. Mtu mzima anayeaminika anaweza kusaidia.' },
          },
        }],
      }],
    },
  ]

  for (const courseSeed of courseSeeds) {
    const existing = await prisma.course.findFirst({ where: { title: courseSeed.title } })
    if (existing) continue
    await prisma.course.create({
      data: {
        title: courseSeed.title,
        subject: courseSeed.subject,
        gradeLevel: courseSeed.gradeLevel,
        description: courseSeed.description,
        translations: courseSeed.translations,
        lessons: {
          create: courseSeed.lessons.map((lesson) => ({
            orderIndex: lesson.orderIndex,
            title: lesson.title,
            storyScenario: lesson.storyScenario,
            explanationBody: lesson.explanationBody,
            everydayExample: lesson.everydayExample,
            estimatedMinutes: lesson.estimatedMinutes,
            translations: lesson.translations,
            questions: {
              create: lesson.questions.map((question) => ({
                prompt: question.prompt,
                options: question.options,
                correctOptionIndex: question.correctOptionIndex,
                remedialHint: question.remedialHint,
                translations: question.translations,
              })),
            },
          })),
        },
      },
    })
  }

  console.log('StraitLearn seed data is ready.')
}

main()
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
