# Source for the new gallery pictures. M(...) mirrors a left half (odd width,
# last char is the centre column); E(...) mirrors a left half to an even width.
def M(*rows): return [r + r[-2::-1] for r in rows]
def E(*rows): return [r + r[::-1] for r in rows]

P = []
def pic(id, title, key, palette, rows):
    w = len(rows[0])
    assert all(len(r) == w for r in rows), (id, [len(r) for r in rows])
    assert all(ch in key for r in rows for ch in r), id
    assert all(any(ch in r for r in rows) for ch in key), (id, 'unused colour')
    assert len(key) == len(palette), id
    P.append(dict(id=id, title=title, key=key, palette=palette, rows=rows))

# ---------- animals ----------
pic('bunny', 'Bunny', '.WPK', ['#CDB4F0', '#FFFFFF', '#FF9EBB', '#3A2E4D'], M(
    '.WW...', '.WW...', '.WP...', '.WP...', '.WWWWW', 'WWWWWW', 'WWKWWW', 'WWWWWP', 'WPWWWW', '.WWWWW', '..WWWW'))
pic('bear', 'Bear', '.BTK', ['#BDE4F4', '#9A6A43', '#E8C9A0', '#2B1D14'], M(
    '.BB...', 'BBBB..', 'BBBBBB', 'BBBBBB', 'BBKBBB', 'BBBBBB', 'BBBTTT', 'BBBTTK', 'BBBTTT', '.BBBBB', '..BBBB'))
pic('panda', 'Panda', '.WKP', ['#B8E0C2', '#FFFFFF', '#2A2A33', '#FFA8C0'], M(
    'KK....', 'KKWWWW', '.WWWWW', 'WWKKWW', 'WWKKWW', 'WWWWWW', 'WPWWWK', 'WWWWWW', '.WWWWW', '..WWWW'))
pic('fox', 'Fox', '.OWK', ['#CFE8D5', '#F08A3C', '#FFF7EC', '#2B2230'], M(
    'OO....', 'OOO...', 'OWOO..', 'OOOOOO', 'OOOOOO', 'OOKOOO', 'WOOOOO', 'WWWOOO', '.WWWWO', '..WWWK', '...WWW'))
pic('chick', 'Chick', '.YOK', ['#BFE9F2', '#FFD84D', '#FF8A3D', '#2E2A36'], E(
    '..YYY', '.YYYY', 'YYYYY', 'YYKYY', 'YYYYO', 'YYYYY', 'YYYYY', '.YYYY', '..OO.'))
pic('owl', 'Owl', '.BWK', ['#283A63', '#B0763F', '#FFF4DC', '#1B1420'], M(
    'BB....', 'BBBBBB', 'BWWWBB', 'BWKWBB', 'BWWWBK', 'BBBBBB', 'BBWBWB', 'BBBWBW', '.BBBBB', '..KK..'))
pic('pig', 'Piglet', '.PDK', ['#C9EBC2', '#FFB3C7', '#F27FA0', '#3B2A33'], M(
    'PP....', 'PPPPPP', 'PPPPPP', 'PPKPPP', 'PPPPPP', 'PPPDDD', 'PPPDKD', 'PPPDDD', '.PPPPP', '..PPPP'))
pic('koala', 'Koala', '.GWK', ['#BFE3D0', '#9AA3B2', '#FFFFFF', '#2B2B36'], M(
    'GGG...', 'GWWG..', 'GWWGGG', 'GGGGGG', '.GKGGG', '.GGGGK', '.GGGGK', '.GGGGG', '..GGGG'))
pic('puppy', 'Puppy', '.TBK', ['#BCD9F5', '#F1D1A2', '#8A5A3A', '#2A1E1A'], M(
    'BB....', 'BBTTTT', 'BBTTTT', 'BBTKTT', 'BBTTTT', '.BTTTT', '..TTTK', '..TTTT', '...TTT'))
pic('mouse', 'Mouse', '.GPK', ['#FFE2A8', '#A9AFBD', '#FF9FB8', '#2B2B36'], M(
    '.GG...', 'GPPG..', 'GPPG..', '.GGGGG', '.GKGGG', '.GGGGG', '..GGGP', '...GGG'))
pic('bee', 'Bee', '.YKW', ['#A9DDF5', '#FFCC33', '#2B2630', '#FFFFFF'], [
    '...K...K...', '....K.K....', '.WW.YYY.WW.', 'WWWYYYYYWWW', 'WWYKYYYKYWW', '.WKKKKKKKW.', '..YYYYYYY..', '..KKKKKKK..', '...YYYYY...', '....KKK....'])
pic('snail', 'Snail', '.YOD', ['#CFEFC9', '#F2D06B', '#F28C5B', '#A2483B'], [
    '.....OOOO..', '....OODDOO.', 'Y.Y.ODOODO.', 'YY..ODODDO.', 'YYY.OODOOO.', 'YYYY.OOOO..', 'YYYYYYYYYYY', '.YYYYYYYYY.'])
pic('turtle', 'Turtle', '.GDK', ['#BDE7F2', '#8FD16A', '#3E8E5A', '#1F2A2A'], [
    '...DDDDD....', '..DDGDGDD...', '.DDGDDDGDDGG', '.DDDDGDDDDGK', 'GDDDDDDDDDGG', '.GG.....GG..', '.GG.....GG..'])
pic('octopus', 'Octopus', '.PDK', ['#9FD6E8', '#B57BEA', '#6E3FB0', '#241A33'], M(
    '..PPPP', '.PPPPP', 'PPPPPP', 'PPKPPP', 'PPPPPP', 'PPPPDD', 'PPPPPP', 'P.PP.P', 'P.PP.P'))
pic('crab', 'Crab', '.RK', ['#FCE5B5', '#F0524A', '#2B2230'], [
    'RR.......RR', 'R.R.K.K.R.R', 'RR..R.R..RR', '.R.RRRRR.R.', '..RRRRRRR..', '.RRRRRRRRR.', 'R.RRRRRRR.R', '..R.R.R.R..'])
pic('jellyfish', 'Jellyfish', '.PLK', ['#27356B', '#FF8FC2', '#C9B6FF', '#1B1730'], M(
    '..PPP', '.PPPP', 'PPPPP', 'PPKPP', 'PPPPP', 'L.L.L', 'L.L.L', '.L.L.', 'L.L.L'))
pic('dino', 'Dino', '.GDK', ['#FFE7B8', '#6FC06A', '#2F7E57', '#1E2A22'], [
    '.........GGG', '.........GKG', '.........GGG', '.........GG.', '..GGGGGGGGG.', '.GGDGGDGGGG.', 'GGGGDGGGGG..', 'G.GG...GG...', '..GG...GG...'])
pic('sheep', 'Sheep', '.WKP', ['#B9E4A8', '#FFFFFF', '#3A3440', '#FFA3B5'], [
    '..WW.WW.WW.', '.WWWWWWWWW.', 'WWWKKKKKWWW', 'WWKKKKKKKWW', 'WWKWKKKWKWW', 'WWKKKKKKKWW', '.WWKKPKKWW.', '.WWWKKKWWW.', '..WWWWWWW..', '..KK...KK..'])
pic('bat', 'Bat', '.PY', ['#1E1B3A', '#9B6BE0', '#FFE14D'], [
    'P.........P', 'PP..P.P..PP', 'PPP.PPP.PPP', 'PPPPPPPPPPP', 'PPPPYPYPPPP', '.PP.PPP.PP.', '.P...P...P.'])
pic('axolotl', 'Axolotl', '.PRK', ['#A8E3E0', '#FFC2D4', '#F2668B', '#3A2A3A'], [
    'R.R.....R.R', '.RRPPPPPRR.', 'R.PPPPPPP.R', '.RPKPPPKPR.', 'R.PPPPPPP.R', '..PPKKKPP..', '...PPPPP...'])
pic('elephant', 'Elephant', '.GPK', ['#FFE3A6', '#9FAEC4', '#FFB0C4', '#2B2B38'], [
    'GGG.....GGG', 'GPPGGGGGPPG', 'GPPGGGGGPPG', 'GPGKGGGKGPG', 'GGGGGGGGGGG', '.GGGGGGGGG.', '...GGGGG...', '....GGG....', '....GGG....', '....GG.....'])
pic('lion', 'Lion', '.YOK', ['#BFE6F0', '#FFD166', '#E07A2F', '#33221A'], M(
    '..OOOO', '.OOOOO', 'OOYYYY', 'OOYKYY', 'OOYYYY', 'OOYYYK', 'OOYYYY', '.OOOOO', '..OOOO'))

# ---------- food ----------
pic('strawberry', 'Strawberry', '.RGY', ['#FFE3EC', '#EF3E5B', '#4CAF50', '#FFE680'], [
    '...G.G...', '.GGGGGGG.', 'RRGGGGGRR', 'RYRRGRRYR', 'RRRYRYRRR', 'RRYRRRYRR', '.RRRYRRR.', '..RYRYR..', '...RRR...', '....R....'])
pic('melon', 'Watermelon', '.GRK', ['#FFF1C9', '#3DA35D', '#FF5C6C', '#2B2230'], [
    'GRRRRRRRRRG', 'GRRKRRRKRRG', '.GRRRKRRRG.', '.GRRRRRRRG.', '..GRRKRRG..', '...GRRRG...', '....GGG....'])
pic('cupcake', 'Cupcake', '.PRB', ['#C9F0E8', '#FF9EC4', '#E5334F', '#B9783F'], [
    '....R....', '...PRP...', '..PPPPP..', '.PPPPPPP.', 'PPPPPPPPP', 'BBBBBBBBB', '.BPBPBPB.', '.BPBPBPB.', '..BPBPB..'])
pic('donut', 'Donut', '.TPY', ['#BDE3FF', '#D9A066', '#FF7EB6', '#FFF275'], [
    '..PPPPPP..', '.PPYPPPYP.', 'PPPPPPPPPP', 'PYPP..PPPP', 'PPPP..PYPP', 'TPPPPPPPPT', 'TTPYPPPPTT', '.TTTTTTTT.', '..TTTTTT..'])
pic('maki', 'Sushi roll', '.KWO', ['#F7D9C4', '#26323A', '#FFFFFF', '#FF8552'], [
    '..KKKKK..', '.KWWWWWK.', 'KWWWWWWWK', 'KWWOOOWWK', 'KWWOOOWWK', 'KWWOOOWWK', 'KWWWWWWWK', '.KWWWWWK.', '..KKKKK..'])
pic('pizza', 'Pizza', '.YRC', ['#CDE7BE', '#FFD15C', '#D9412F', '#C98B4B'], [
    'CCCCCCCCC', 'CCCCCCCCC', '.YYRRYYY.', '.YYRRYYY.', '..YYYYY..', '..YYYRR..', '..YYYRR..', '...YYY...', '...YYY...', '....Y....'])
pic('avocado', 'Avocado', '.GLB', ['#FFE9D6', '#4E8B3A', '#DDEB8A', '#8A5A33'], [
    '...GGG...', '..GLLLG..', '..GLLLG..', '.GLLLLLG.', '.GLLBLLG.', 'GLLBBBLLG', 'GLLBBBLLG', 'GLLLBLLLG', '.GLLLLLG.', '..GGGGG..'])
pic('egg', 'Fried egg', '.WY', ['#3A3F4F', '#FFFFFF', '#FFB627'], [
    '..WWWW....', '.WWWWWWW..', 'WWWYYYWWW.', 'WWYYYYYWWW', 'WWYYYYYWWW', '.WWYYYWWW.', '.WWWWWWW..', '...WWWW...'])
pic('pear', 'Pear', '.GBL', ['#FFE6C7', '#9BC53D', '#7A4B2A', '#D9F08A'], [
    '....B....', '...BG....', '...GGG...', '...GGG...', '..GGGGG..', '..GLGGG..', '.GLGGGGG.', '.GGGGGGG.', '.GGGGGGG.', '..GGGGG..'])
pic('carrot', 'Carrot', '.OGD', ['#CFEAF7', '#FF8C2B', '#4CAF50', '#D9641A'], [
    '.G..G..G.', '..G.G.G..', '...GGG...', '..OOOOO..', '..ODOOO..', '...OOO...', '...OOD...', '...OOO...', '....O....', '....O....'])
pic('boba', 'Bubble tea', '.PTK', ['#D8F3DC', '#FF8FAB', '#E7B98A', '#3A2A2A'], [
    '......P..', '.....P...', '.PPPPPPP.', '.TTTTPTT.', '.TTTTTTT.', '.TTTTTTT.', '..TTTTT..', '..TKTKT..', '..KTKTK..', '..TKTKT..', '...TTT...'])
pic('cookie', 'Cookie', '.TK', ['#BFD7EA', '#D9A25F', '#5A3A29'], [
    '..TTTTTT..', '.TTKTTTTT.', 'TTTTTTKTTT', 'TKTTTTTTTT', 'TTTTKTTTKT', 'TTTTTTTTTT', 'TTKTTTKTTT', '.TTTTTTTT.', '..TTKTTT..'])
pic('lollipop', 'Lollipop', '.PWS', ['#C8F2E0', '#FF5E8A', '#FFFFFF', '#B58B5A'], [
    '..PPPPP..', '.PWWWWWP.', 'PWWPPPWWP', 'PWPPWPPWP', 'PWPWWWPWP', 'PWPPWPPWP', 'PWWPPPWWP', '.PWWWWWP.', '..PPPPP..', '....S....', '....S....', '....S....'])
pic('popsicle', 'Popsicle', '.POS', ['#BDEBFF', '#FF7EB6', '#FFA94D', '#D9B382'], [
    '..PPP..', '.PPPPP.', '.PPPPP.', '.PPPPP.', '.PPPPP.', '.OOOOO.', '.OOOOO.', '.OOOOO.', '.OOOOO.', '...S...', '...S...'])

# ---------- nature ----------
pic('tulip', 'Tulip', '.RG', ['#FFF3C4', '#F0476B', '#4CAF50'], [
    '.R..R..R.', '.RR.R.RR.', '.RRRRRRR.', '.RRRRRRR.', '..RRRRR..', '...RRR...', '....G....', '.G..G....', '.GG.G.GG.', '..GGGGG..', '....G....'])
pic('sunflower', 'Sunflower', '.YBG', ['#BFE6FF', '#FFCB2E', '#7A4A21', '#4CAF50'], [
    '....Y.Y....', '..Y.YYY.Y..', '...YYYYY...', '.YYYBBBYYY.', '..YBBBBBY..', '.YYBBBBBYY.', '..YBBBBBY..', '.YYYBBBYYY.', '...YYYYY...', '..Y.YGY.Y..', '.....G.....', '....GG.....'])
pic('rainbow', 'Rainbow', '.RYB', ['#D9F1FF', '#FF5D73', '#FFD23F', '#4D9DE0'], [
    '..RRRRRRR..', '.RRYYYYYRR.', 'RRYYBBBYYRR', 'RYYBB.BBYYR', 'RYBB...BBYR', 'RYB.....BYR', 'RYB.....BYR'])
pic('rain', 'Rain cloud', '.WB', ['#7C8DB5', '#FFFFFF', '#4DC3FF'], [
    '...WWW....', '..WWWWWW..', '.WWWWWWWW.', 'WWWWWWWWWW', 'WWWWWWWWWW', '..........', '.B..B..B..', '..B..B..B.', '.B..B..B..'])
pic('sun', 'Sunny', '.YO', ['#9ADCF7', '#FFD23F', '#F2762E'], [
    '.....Y.....', '.Y...Y...Y.', '..Y.....Y..', '....YYY....', '...YYYYY...', 'YY.YOYOY.YY', '...YYYYY...', '....YYY....', '..Y.....Y..', '.Y...Y...Y.', '.....Y.....'])
pic('snowman', 'Snowman', '.WKO', ['#9CC9E8', '#FFFFFF', '#2B2B36', '#FF8C2B'], [
    '...KKK...', '...KKK...', '..KKKKK..', '...WWW...', '..WKWKW..', '..WWOWW..', '...WWW...', '..WWWWW..', '.WWWKWWW.', '.WWWKWWW.', '..WWWWW..'])
pic('mountain', 'Mountain', '.MWY', ['#A6DCF7', '#7B8AA8', '#FFFFFF', '#FFD23F'], [
    '.........YY', '....W....YY', '...WWW.....', '..WWMWW.W..', '..MMMMMWWW.', '.MMMMMMMMMM', 'MMMMMMMMMMM', 'MMMMMMMMMMM'])
pic('planet', 'Planet', '.OY', ['#1D1B3A', '#F28C5B', '#FFE08A'], [
    '...OOOO....', '..OOOOOO.YY', '.OOOOOOOYY.', '.OOOOOYYO..', '.OOOYYOOO..', '.OYYOOOOO..', 'YY.OOOOO...', 'Y...OOO....'])
pic('flame', 'Campfire', '.ROY', ['#232946', '#E63946', '#FF9F1C', '#FFE66D'], [
    '....R....', '...RR....', '...RRR.R.', '.R.RRRRR.', '.RRROORR.', 'RRROOORRR', 'RROOYOORR', 'RROYYYORR', '.RROYORR.', '..RRRRR..'])
pic('xmas', 'Christmas tree', '.GRY', ['#1F2D50', '#3DA35D', '#FF5C6C', '#FFD23F'], [
    '....Y....', '...YYY...', '....G....', '...GGG...', '..GRGGG..', '...GGG...', '..GGGRG..', '.GGGGGGG.', '.GRGGGGG.', 'GGGGGRGGG', '...YYY...'])
pic('pumpkin', 'Pumpkin', '.OGK', ['#2A2140', '#FF8C2B', '#5BAA4A', '#2B1B12'], [
    '.....G.....', '....GG.....', '..OOOOOOO..', '.OOOOOOOOO.', 'OOKKOOOKKOO', 'OOOOOKOOOOO', 'OKOOOOOOOKO', 'OOKKKKKKKOO', '.OOOOOOOOO.', '..OOOOOOO..'])
pic('earth', 'Earth', '.BG', ['#1B1B3A', '#3D8BFD', '#57C785'], [
    '..BBBBBB..', '.BGGBBBBB.', 'BGGGGBBGBB', 'BGGGBBBGGB', 'BBGGBBGGGB', 'BBBGBBGGGB', 'BBBGBBBGBB', 'BBBBBBBBBB', '.BBBGGBBB.', '..BBBBBB..'])
pic('sprout', 'Sprout', '.GB', ['#FFF1D0', '#5DBB63', '#C9764A'], [
    '..GG.GG..', '.GGG.GGG.', '..GGGGG..', '....G....', '....G....', '.BBBBBBB.', '.BBBBBBB.', '..BBBBB..', '..BBBBB..'])

# ---------- things ----------
pic('balloon', 'Balloon', '.RWS', ['#BEE7FF', '#FF4D6D', '#FFFFFF', '#7A7A8C'], [
    '..RRRRR..', '.RRWRRRR.', 'RRWRRRRRR', 'RRWRRRRRR', 'RRRRRRRRR', '.RRRRRRR.', '..RRRRR..', '...RRR...', '....S....', '...S.....', '....S....'])
pic('gift', 'Present', '.RY', ['#CDEFD8', '#E63950', '#FFD23F'], [
    '..YY.YY..', '.Y.YYY.Y.', '..YYYYY..', 'RRRRYRRRR', 'RRRRYRRRR', 'YYYYYYYYY', 'RRRRYRRRR', 'RRRRYRRRR', 'RRRRYRRRR'])
pic('airballoon', 'Hot-air balloon', '.RYB', ['#BFE9FF', '#F25F5C', '#FFE066', '#8A5A3A'], [
    '..YYRYY..', '.RYYRYYR.', 'RRYYRYYRR', 'RRYYRYYRR', 'RRYYRYYRR', '.RYYRYYR.', '..YYRYY..', '...B.B...', '...B.B...', '...BBB...', '...BBB...'])
pic('kite', 'Kite', '.RYB', ['#C7EBFF', '#FF5D73', '#FFD23F', '#5B6EE1'], [
    '....R....', '...RRY...', '..RRRYY..', '.RRRRYYY.', 'RRRRRYYYY', '.YYYYRRR.', '..YYYRR..', '...YYR...', '....Y....', '.....B...', '....B....', '.....B...'])
pic('gem', 'Diamond', '.CBW', ['#2A2550', '#6FE3F2', '#2F8FE0', '#FFFFFF'], [
    '..CCCCCCC..', '.CWCCBCCBC.', 'CWCCCBCCCBC', 'BBBBBBBBBBB', '.CCCBBBCCC.', '..CCCBCCC..', '...CCBCC...', '....CBC....', '.....C.....'])
pic('potion', 'Potion', '.BWP', ['#2B2445', '#B9783F', '#E6F1FF', '#B15CFF'], [
    '...BBB...', '...BBB...', '...WWW...', '...W.W...', '..WW.WW..', '.WPPPPPW.', 'WPPWPPPPW', 'WPPPPPWPW', 'WPPPPPPPW', '.WWWWWWW.'])
pic('ufo', 'UFO', '.CSY', ['#1C1C3C', '#7DF9D0', '#A9B4C8', '#FFE66D'], [
    '....CCC....', '...CCCCC...', '...CCCCC...', '.SSSSSSSSS.', 'SSYSSYSSYSS', '.SSSSSSSSS.', '....YYY....', '...YYYYY...'])
pic('gamepad', 'Gamepad', '.GKR', ['#E6DDF7', '#8D96AD', '#2B2B38', '#FF5D73'], [
    '.GGGGGGGGG.', 'GGGGGGGGGGG', 'GGKGGGGGRGG', 'GKKKGGGRGRG', 'GGKGGGGGRGG', 'GGGG...GGGG', '.GG.....GG.'])
pic('note', 'Music', '.K', ['#FFD6E8', '#3A2E5C'], [
    '....KKKKKK', '....KKKKKK', '....K....K', '....K....K', '....K....K', '..KKK..KKK', '.KKKK.KKKK', '.KKKK.KKKK', '..KK...KK.'])
pic('alien', 'Alien', '.GK', ['#2B1F4D', '#8CF26B', '#1B1B2B'], [
    '..GGGGG..', '.GGGGGGG.', 'GGGGGGGGG', 'GKKGGGKKG', 'GKKKGKKKG', 'GGKKGKKGG', '.GGGGGGG.', '..GGKGG..', '...GGG...'])
pic('skull', 'Skull', '.WK', ['#6C4AB6', '#FFFFFF', '#241A3D'], [
    '..WWWWW..', '.WWWWWWW.', 'WWWWWWWWW', 'WKKWWWKKW', 'WKKWWWKKW', 'WWWWKWWWW', '.WWWWWWW.', '..WKWKW..', '..WWWWW..'])
pic('bow', 'Bow', '.PD', ['#FFF0C9', '#FF6FA5', '#D93B7C'], [
    'PPP.....PPP', 'PPPP...PPPP', 'PPPPPDPPPPP', 'PPPPDDDPPPP', 'PPPPPDPPPPP', 'PPPP...PPPP', 'PPP.....PPP'])
pic('lighthouse', 'Lighthouse', '.YRW', ['#22305C', '#FFE66D', '#E5484D', '#FFFFFF'], [
    '...YYY...', '.Y.YYY.Y.', '...RRR...', '...WWW...', '...RRR...', '...WWW...', '..RRRRR..', '..WWWWW..', '..RRRRR..', '.WWWWWWW.', '.RRRRRRR.'])
pic('castle', 'Castle', '.RSK', ['#BCE6FF', '#E5484D', '#B3BCCB', '#3A3F52'], [
    '.....R.....', '.....RR....', 'S.S..S..S.S', 'SSS.SSS.SSS', 'SSSSSSSSSSS', 'SSKSSSSSKSS', 'SSSSKKKSSSS', 'SSSSKKKSSSS', 'SSSSKKKSSSS'])
pic('car', 'Little car', '.RWK', ['#CFF0D0', '#F0524A', '#D9F3FF', '#2B2B36'], [
    '...RRRRR...', '..RWWRWWR..', '.RRWWRWWRR.', 'RRRRRRRRRRR', 'RRRRRRRRRRR', '.KK.....KK.', '.KK.....KK.'])
pic('ruby', 'Ruby heart', '.RWD', ['#FFE0EC', '#F0355B', '#FFFFFF', '#A81640'], [
    '.RR...RR.', 'RWWR.RRRR', 'RWRRRRRRD', 'RRRRRRRRD', '.RRRRRRD.', '..RRRRD..', '...RRD...', '....D....'])
pic('paw', 'Paw', '.P', ['#3B2F5E', '#FF9EC4'], [
    '..PP.PP..', '..PP.PP..', 'PP.....PP', 'PP.PPP.PP', '..PPPPP..', '.PPPPPPP.', '.PPPPPPP.', '..PP.PP..'])
pic('gameboy', 'Handheld', '.SGK', ['#FFD6A5', '#C9CED9', '#8BC34A', '#3A3A4A'], [
    'SSSSSSSSS', 'SGGGGGGGS', 'SGGGGGGGS', 'SGGGGGGGS', 'SGGGGGGGS', 'SSSSSSSSS', 'SSKSSSSKS', 'SKKKSSKSS', 'SSKSSSSSS', 'SSSSSSSSS', '.SSSSSSS.'])
pic('candy', 'Candy', '.PW', ['#C9F2FF', '#FF5E8A', '#FFFFFF'], [
    'P.........P', 'PP.PPPPP.PP', 'PPPPWPWPPPP', 'PPPWPWPWPPP', 'PPPPWPWPPPP', 'PP.PPPPP.PP', 'P.........P'])
