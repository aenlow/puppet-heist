self.PUPPET_ONLINE=1;
// if something is missing, say so on the screen instead of showing nothing
(function(){var L=function(t){var e=document.getElementById('load');if(e){e.textContent=t}};self.puppetMissing=function(f){if(self.puppetOld)return;self.puppetBroken=f;L('A game file is missing: '+f+'. Check that everything from the zip was uploaded, then refresh.')};
addEventListener('load',function(){var g=(self.PUPPET_VER||{}).game;if(g!==20&&!self.puppetBroken){self.puppetOld=1;self.puppetBroken='game.js';var m='game.js is from an older version of the game. Upload everything from the new zip again, wait a minute, then refresh.';L(m);setInterval(function(){L(m)},300)}});
addEventListener('error',function(e){var t=e.target;if(t&&t.tagName==='SCRIPT'){puppetMissing(String(t.getAttribute('src')||'a script').split('?')[0]);return}if(e.message&&!self.heist&&!self.puppetBroken)L('The game could not start: '+e.message)},true);
setTimeout(function(){if(!self.heist&&!self.puppetBroken)L('Still loading. The first time can take a minute on slow internet.')},15000)})();
