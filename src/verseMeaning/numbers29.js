import {chapter,R} from '../numbers2530EditorialSources.js'
const S={
 first:['Numbers 29:1–6','The first day of the seventh month is marked by sounding and a festival offering, in addition to the daily and monthly cycles.'],
 tenth:['Numbers 29:7–11','The tenth day of the seventh month is a sacred day of self-humbling and rest. Its additional offerings are distinct from the earlier atonement ritual of Leviticus 16.'],
 booths:['Numbers 29:12–34','A seven-day celebration begins on the fifteenth day. The burnt-offering cattle decrease from thirteen to seven while the rams and lambs remain constant.'],
 eighth:['Numbers 29:35–39','An eighth day concludes the festival with a different offering group. The chapter distinguishes obligatory festival offerings from voluntary ones and vows. The transmission notice is Hebrew/Latin 30:1, KJV/WEB 29:40.']
}
const limit='Ancient sanctuary calendar, not a modern ritual prescription, purchase requirement or independently verified historical observance.'
const grain='Grain and oil are associated with the animal categories. This is a recurring ancient offering category, not a modern recipe or unit conversion.'
const opening=(n,k,day,group)=>[n,k,'The '+day+' day of the festival lists '+group+' cattle, two rams and fourteen year-old lambs.','Day '+day+' offering group','The cattle number is one less than on the preceding day, while the numbers of rams and lambs stay fixed.','What remains constant, and what changes between this day and the preceding day?',limit]
const extras=(n,day)=>[n,'booths','The '+day+' day’s meal and liquid accompaniments correspond to the listed animal categories and quantities.','Day '+day+' accompaniments','This repeated clause connects the changing cattle count with the corresponding accompanying offerings.','How does the number in the preceding verse affect the associated offerings?',limit]
const close=(n,day)=>[n,'booths','The '+day+' day also has a goat designated as a sin or purification offering, alongside the continual burnt offering and accompaniments.','Day '+day+' purification and daily cycle','This clause closes the daily group, preserving the established baseline alongside the festival observance.','Which offering categories recur independently of the changing cattle count?',limit]
const rows=[
[1,'first','The first day of the seventh month is marked as sacred, with a restriction on ordinary work and a day of sounding. All five bundled editions expressly use trumpets; Chabad’s Hebrew presentation uses shofar language.','Day of sounding','This identifies the occasion associated in later Jewish interpretation with Rosh Hashanah.','How does the sounding distinguish this festival day from the preceding monthly pattern?',limit],
[2,'first','The day’s additional burnt-offering group has one young bull or calf, one ram and seven year-old lambs.','A distinct group','The single bovine offering differs from the two listed for the beginning of a month in 28:11.','How does the stated group differ from the monthly group?',limit],
[3,'first','The grain and oil accompaniment for the bovine and ram categories uses distinct measures.','Grain by category',grain,'What repeated relationship between animal categories and measures is present?',limit],
[4,'first','The seven lambs are accompanied individually by the specified grain measure.','Lamb accompaniment',grain,'How does this line complete the grain list begun in verse 3?',limit],
[5,'first','A goat for atonement is specified in addition to the burnt-offering group.','Atonement','The calendar includes purification alongside offerings of a different stated purpose.','How does this category differ from the group in verse 2?',limit],
[6,'first','These offerings are added to both the new-month observance and the continual daily service.','Three overlapping cycles','The first day of the month can carry monthly and festival obligations without displacing the daily one.','How do the daily, monthly and annual cycles accumulate rather than replace one another?',limit,[R(29,'Commentary on 29:6','Rashi explicitly identifies the new-month offering here as the additional monthly offering falling on Rosh Hashanah.')]],
[7,'tenth','The tenth day combines sacred observance, self-affliction or self-humbling, and rest. KJV/WEB/Hebrew broadly prohibit work; DRC/VUL/CPDV specifically use servile work language.','Atonement day','The day corresponds to the Day of Atonement of Leviticus 16 and 23. The verse’s language concerns a communal religious observance.','How does the character of this day differ from the day of sounding?', 'No instruction to harm oneself, medically unsafe fasting, coercion or universal contemporary ritual obligation.'],
[8,'tenth','The burnt-offering group for the tenth day uses the same animal quantities as the first day.','Similar group, different date','The numbers alone do not identify the festival because the surrounding date and purpose differ.','What distinguishes this offering from the similar group in verse 2?',limit],
[9,'tenth','The grain and oil quantities for the bovine and ram categories are specified.','Grain accompaniment',grain,'Which earlier arrangement is repeated on this different sacred day?',limit],
[10,'tenth','The lambs have their grain portion; DRC/VUL use tenth-of-a-tenth wording, unlike CPDV/KJV/WEB/Hebrew one tenth per lamb.','Measure wording',grain,'How do the edition words differ while preserving the same role in the calendar?',limit],
[11,'tenth','The goat designated here for purification is additional to the particular atonement offering and the continual service.','Distinct atonement offerings','The calendar distinguishes the extra festival offering from the earlier description of the Day of Atonement in Leviticus 16.','Which two related sets of offerings need to be kept distinct?',limit,[R(29,'Commentary on 29:11','Rashi connects the other atonement offering with the goat described in Leviticus 16:9 and 15, while retaining the additional festival group separately.')]],
[12,'booths','The fifteenth day of the seventh month begins a seven-day festival, associated with Booths (Sukkot; Leviticus 23:34). The day is sacred and ordinary work restricted.','Seven-day festival','The date places it after the first- and tenth-day observances.','How is the duration of the third festival distinguished from the single-day observances?',limit],
[13,'booths','The first day’s group has thirteen cattle, two rams and fourteen year-old lambs.','First festival day','This introduces the sequence of decreasing cattle counts in the subsequent six days.','What quantities will provide the baseline for following the pattern?',limit],
[14,'booths','The accompanying flour mixed with oil is associated with the cattle and rams. Latin-family wording introduces libations here, whereas English/Hebrew describe meal offerings.','Grain and libation language','All witnesses refer to the flour and oil accompaniment, although the category label is rendered differently.','How can the substance named in the verse help to clarify its terminology?',limit],
[15,'booths','The fourteen lambs have a grain accompaniment; DRC/VUL use tenth-of-a-tenth wording, CPDV/KJV/WEB/Hebrew one tenth.','Lambs’ portions',grain,'How does the lamb category complete the first day’s grain list?',limit],
close(16,'first'),
opening(17,'booths','second',12),
extras(18,'second'),
close(19,'second'),
opening(20,'booths','third',11),
extras(21,'third'),
close(22,'third'),
opening(23,'booths','fourth',10),
extras(24,'fourth'),
close(25,'fourth'),
opening(26,'booths','fifth',9),
extras(27,'fifth'),
close(28,'fifth'),
opening(29,'booths','sixth',8),
extras(30,'sixth'),
close(31,'sixth'),
opening(32,'booths','seventh',7),
extras(33,'seventh'),
close(34,'seventh'),
[35,'eighth','The eighth day has a solemn gathering or special sacred status, and ordinary labor is restricted.','Eighth-day assembly','Unlike the preceding seven-day group, the next verse introduces a much smaller animal group.','How does the eighth day conclude rather than simply continue the numerical sequence?',limit,[R(29,'Commentary on 29:35','Rashi distinguishes abstaining from ordinary labor from a second reading requiring an overnight stay in Jerusalem. Separately he cites an Aggadah relating the prior seventy cattle to the nations and the final observance to a small intimate feast.')]],
[36,'eighth','The eighth day’s burnt-offering group drops to one bovine animal, one ram and seven year-old lambs.','Changed group','This breaks the preceding progression from thirteen to seven cattle across seven days.','What change in all three quantities distinguishes the closing day?',limit,[R(29,'Commentary on 29:36','Rashi contrasts the concluding smaller group with the earlier offerings, interpreting the conclusion through a story of affection and a wish to remain together longer.')]],
[37,'eighth','Grain and liquid offerings accompany the revised eighth-day group. The Hebrew and KJV/WEB witnesses explicitly relate them to the numbers.','Accompaniments of the closing day','The established accompanying categories continue despite the changed animal totals.','Which aspects continue even as the main group changes?',limit],
[38,'eighth','The closing day retains a goat for purification alongside the continual service.','Purification and daily continuity','The distinct eighth-day group does not cancel the recurring daily cycle.','Which ongoing relationship holds throughout both chapters?',limit],
[39,'eighth','The calendar concludes by distinguishing the appointed festival offerings from voluntary offerings and vows, listing categories of offerings.','Obligation and voluntary offerings','The distinction prepares for the laws on vows in chapter 30.','What distinction does the conclusion make between scheduled observance and personal promises?',limit,[R(29,'Commentary on 29:39','Rashi distinguishes fixed festival obligations from vowed and voluntary offerings and relates the latter to timely fulfillment in his reading of the ancient framework.')]]
]
export const {records,sources,nativeAnchors}=chapter(29,S,rows)
