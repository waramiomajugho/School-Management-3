using System.Globalization;
using System.Text;
using School.Application.Interfaces;
using School.Domain;

namespace School.Infrastructure;

public class CsvStudentRepository : IStudentRepository
{
    private readonly string _filePath;
    private const string Header = "studentid,Name,Email";

    public CsvStudentRepository(string filePath = "data/students.csv")
    {
        _filePath = filePath;
        EnsureFileExists();
    }

    public IEnumerable<Student> GetAllStudents()
    {
        EnsureFileExists();
        var lines = File.ReadAllLines(_filePath);
        var students = new List<Student>();

        for (var i = 1; i < lines.Length; i++) // skip header
        {
            if (string.IsNullOrWhiteSpace(lines[i]))
                continue;

            var fields = ParseCsvLine(lines[i]);
            if (fields.Count < 3)
                continue;

            if (!Guid.TryParse(fields[0], out var id))
                continue;

            students.Add(new Student
            {
                studentid = id,
                Name = fields[1],
                Email = fields[2]
            });
        }

        return students;
    }

    public Student? GetStudentById(Guid id)
    {
        return GetAllStudents().FirstOrDefault(s => s.studentid == id);
    }

    public void AddStudent(Student student)
    {
        if (student.studentid == Guid.Empty)
            student.studentid = Guid.NewGuid();

        var students = GetAllStudents().ToList();
        students.Add(student);
        WriteAll(students);
    }

    public void UpdateStudent(Student student)
    {
        var students = GetAllStudents().ToList();
        var index = students.FindIndex(s => s.studentid == student.studentid);
        if (index == -1)
            return;

        students[index] = student;
        WriteAll(students);
    }

    public void DeleteStudent(Guid id)
    {
        var students = GetAllStudents().Where(s => s.studentid != id).ToList();
        WriteAll(students);
    }

    private void WriteAll(IEnumerable<Student> students)
    {
        EnsureFileExists();
        var sb = new StringBuilder();
        sb.AppendLine(Header);

        foreach (var s in students)
        {
            sb.AppendLine(string.Join(",",
                Escape(s.studentid.ToString("D", CultureInfo.InvariantCulture)),
                Escape(s.Name),
                Escape(s.Email)));
        }

        File.WriteAllText(_filePath, sb.ToString(), Encoding.UTF8);
    }

    private void EnsureFileExists()
    {
        var directory = Path.GetDirectoryName(_filePath);
        if (!string.IsNullOrWhiteSpace(directory))
            Directory.CreateDirectory(directory);

        if (!File.Exists(_filePath))
            File.WriteAllText(_filePath, Header + Environment.NewLine, Encoding.UTF8);
    }

    private static string Escape(string? value)
    {
        value ??= string.Empty;
        if (value.Contains(',') || value.Contains('"') || value.Contains('\n') || value.Contains('\r'))
            return $"\"{value.Replace("\"", "\"\"")}\"";

        return value;
    }

    private static List<string> ParseCsvLine(string line)
    {
        var fields = new List<string>();
        var current = new StringBuilder();
        var inQuotes = false;

        for (var i = 0; i < line.Length; i++)
        {
            var c = line[i];

            if (inQuotes)
            {
                if (c == '"' && i + 1 < line.Length && line[i + 1] == '"')
                {
                    current.Append('"');
                    i++;
                }
                else if (c == '"')
                {
                    inQuotes = false;
                }
                else
                {
                    current.Append(c);
                }
            }
            else if (c == '"')
            {
                inQuotes = true;
            }
            else if (c == ',')
            {
                fields.Add(current.ToString());
                current.Clear();
            }
            else
            {
                current.Append(c);
            }
        }

        fields.Add(current.ToString());
        return fields;
    }
}