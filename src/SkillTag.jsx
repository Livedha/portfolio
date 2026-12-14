function SkillTag({skill, onRemove}) {
    return (
        <span className = "skill-tag">
            {skill}
            <button onClick = {() => onRemove(skill)}>
                x
            </button>

        </span>
    );

}
export default SkillTag;