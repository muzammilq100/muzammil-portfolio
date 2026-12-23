# laptop pictures from the wide arrangement, phone pictures from the tall one
A=${1:-m}; L=${2:-d}
for x in "wide tex 1536 1920" "tall tex_l 1024 1000"; do set -- $x; bash tex1.sh drawer ${A}_top_$1.png $2 $3 srgb 0 1.5; bash tex1.sh drawer_hero ${A}_toph_$1.png $2 $3 srgb 0 1.5; bash tex1.sh drawer_flow ${A}_topf_$1.png $2 1024 linear 0 1; bash tex1.sh last ${L}_$1.png $2 $4 srgb 0 1; bash tex1.sh last_flow ${L}_$1_f.png $2 960 linear 0 1; bash tex1.sh plume ${A}_quill.png $2 $([ $2 = tex ] && echo 2048 || echo 1024) srgb 1 1; done
