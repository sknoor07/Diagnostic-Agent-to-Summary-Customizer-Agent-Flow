interface AuthInputProps {
    type: string;
    name: string;
    placeholder: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function AuthInput({
    type,
    name,
    placeholder,
    onChange,
}: AuthInputProps) {
    return (
        <input
            type={type}
            name={name}
            placeholder={placeholder}
            className="w-full p-2 rounded bg-zinc-800"
            onChange={onChange}
        />
    );
}
